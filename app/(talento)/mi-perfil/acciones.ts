"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { normalizarCelular } from "@/lib/auth/destino";
import { MODO_DEMO } from "@/lib/demo";
import { esOficioPresencial, modalidadDeLaForma, OFICIOS_PRESENCIALES_BASE } from "@/lib/oficios-presenciales";
import { esForma, type FormaContratar, type Modalidad } from "@/lib/formas";
import { esHogar, esSituacion } from "@/lib/ingresos";
import { borrarArchivosPerfil } from "@/lib/privacidad/borrar-archivos";
import { crearClienteAdmin } from "@/lib/supabase/admin";
import { crearClienteServidor } from "@/lib/supabase/server";

// Acciones de /mi-perfil. Todas pasan por la sesión de la persona: RLS decide qué puede tocar.

export type Estado = { error?: string; aviso?: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ERROR = "No pudimos guardar el cambio. Intenta de nuevo o pide ayuda.";
const TIPOS_ARCHIVO = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_ARCHIVO = 10 * 1024 * 1024;

async function sesion() {
  const supabase = await crearClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");
  const { data: perfil } = await supabase
    .from("talent_profiles")
    .select("id, estado, oficio")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!perfil) redirect("/perfil/nuevo");
  return { supabase, user, perfil: perfil as { id: string; estado: string; oficio: string | null } };
}

const texto = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export async function actualizarDatos(_p: Estado, datos: FormData): Promise<Estado> {
  const nombre = texto(datos.get("nombre"), 80);
  const ubicacion = texto(datos.get("ubicacion"), 80);
  const oficio = texto(datos.get("oficio"), 120);
  const resumen = texto(datos.get("resumen"), 600);
  if (nombre.length < 2 || ubicacion.length < 2 || oficio.length < 2) {
    return { error: "Nombre, ciudad u oficio están vacíos." };
  }
  const { supabase, perfil } = await sesion();
  const { error } = await supabase
    .from("talent_profiles")
    .update({
      nombre,
      ubicacion,
      oficio,
      resumen: resumen || null,
      zona_local: texto(datos.get("zona_local"), 100) || null,
    })
    .eq("id", perfil.id);
  if (error) return { error: ERROR };
  revalidatePath("/mi-perfil");
  return { aviso: "Guardado." };
}

export async function cambiarVisibilidad(datos: FormData) {
  const visibilidad = datos.get("visibilidad") === "visible" ? "visible" : "reservado";
  const { supabase, perfil } = await sesion();
  await supabase.from("talent_profiles").update({ visibilidad }).eq("id", perfil.id);
  revalidatePath("/mi-perfil");
}

// Pausar oculta el perfil a las organizaciones y detiene las invitaciones nuevas (la base lo
// garantiza: ver 20261228000001_pausa_detiene_invitaciones.sql). No borra nada: lo que ya llegó y
// lo que está en curso sigue, y el historial se conserva.
export async function cambiarDisponibilidad(_p: Estado, datos: FormData): Promise<Estado> {
  const estado = datos.get("estado") === "pausado" ? "pausado" : "publicado";
  if (MODO_DEMO) return { aviso: "En la demostración no se guarda nada." };
  const { supabase, perfil } = await sesion();
  if (perfil.estado === "borrador") return { error: "Tu perfil todavía no está publicado: primero cuenta tu historia." };
  const { error } = await supabase.from("talent_profiles").update({ estado }).eq("id", perfil.id);
  if (error) return { error: ERROR };
  revalidatePath("/mi-perfil");
  revalidatePath("/inicio");
  return {
    aviso:
      estado === "pausado"
        ? "Listo. Pausamos las invitaciones nuevas. Lo que ya tienes sigue igual."
        : "Listo. Las organizaciones verificadas pueden volver a invitarte.",
  };
}

// Pensión o subsidio: privado, solo para avisarle a la persona antes de aceptar un acuerdo.
export async function guardarIngresos(_p: Estado, datos: FormData): Promise<Estado> {
  const situacion = datos.get("situacion");
  const hogar = datos.get("hogar");
  if (!esSituacion(situacion)) return { error: "Elige una opción." };
  if (situacion === "colombia_mayor" && !esHogar(hogar)) return { error: "Cuéntanos con quién vives." };
  if (MODO_DEMO) return { aviso: "En la demostración no se guarda. Así quedaría tu respuesta." };
  const { supabase } = await sesion();
  const { error } = await supabase.rpc("guardar_situacion_ingresos", {
    situacion,
    hogar: situacion === "colombia_mayor" ? hogar : null,
  });
  if (error) return { error: ERROR };
  revalidatePath("/mi-perfil");
  revalidatePath("/oportunidades");
  return { aviso: "Guardado. Solo tú y el equipo de Kánna lo saben." };
}

export async function actualizarFormas(_p: Estado, datos: FormData): Promise<Estado> {
  const formas = datos.getAll("formas").map(String).filter(esForma) as FormaContratar[];
  if (!formas.length) return { error: "Elige al menos una forma de trabajar." };
  const horasCrudas = String(datos.get("horas") ?? "").trim();
  const horas = horasCrudas ? Number(horasCrudas) : null;
  if (horas !== null && (!Number.isInteger(horas) || horas < 1 || horas > 48)) {
    return { error: "Escribe un número de horas entre 1 y 48." };
  }
  const modalidad = ["presencial", "remoto", "mixto"].includes(String(datos.get("modalidad")))
    ? String(datos.get("modalidad"))
    : "presencial";
  const orientacion = datos.get("orientacion") === "si";

  const { supabase, user, perfil } = await sesion();
  // Oficio presencial: solo las mentorías y los talleres pueden ser desde la casa.
  const { data: palabras } = await supabase.from("oficios_presenciales").select("palabra");
  const presencial = esOficioPresencial(
    perfil.oficio ?? "",
    palabras?.length ? palabras.map((x) => x.palabra as string) : OFICIOS_PRESENCIALES_BASE,
  );
  await supabase.from("talent_offers").delete().eq("talent_id", perfil.id);
  const { error } = await supabase.from("talent_offers").insert(
    formas.map((tipo) => {
      const tarifa = Number(String(datos.get(`tarifa-${tipo}`) ?? "").replace(/[^\d]/g, ""));
      return {
        talent_id: perfil.id,
        tipo,
        horas_semana: horas,
        modalidad: modalidadDeLaForma(tipo, modalidad as Modalidad, presencial, modalidad !== "presencial"),
        tarifa_esperada: tarifa > 0 ? tarifa : null,
        quiere_orientacion: orientacion,
      };
    }),
  );
  if (error) return { error: ERROR };
  if (orientacion) {
    await supabase.from("help_requests").insert({
      user_id: user.id,
      canal: "orientacion_tarifa",
      motivo: "Pidió orientación sobre cuánto cobrar desde Mi perfil.",
    });
  }
  revalidatePath("/mi-perfil");
  return { aviso: "Guardado." };
}

export async function quitarEtiqueta(datos: FormData) {
  const id = String(datos.get("id") ?? "");
  if (!UUID.test(id)) return;
  const { supabase } = await sesion();
  await supabase.from("footprint_tags").delete().eq("id", id);
  revalidatePath("/mi-perfil");
}

export async function agregarReferencia(_p: Estado, datos: FormData): Promise<Estado> {
  const nombre = texto(datos.get("nombre"), 80);
  const descripcion = texto(datos.get("descripcion"), 120);
  const telefono = normalizarCelular(String(datos.get("telefono") ?? ""));
  if (nombre.length < 2) return { error: "Escribe el nombre de la persona." };
  if (!telefono) return { error: "Escribe un celular de 10 números, empezando por 3." };
  if (descripcion.length < 2)
    return {
      error: "Cuéntanos de dónde te conoce, por ejemplo «fue mi jefe en la planta».",
    };

  const { supabase, perfil } = await sesion();
  const { error } = await supabase.from("evidence").insert({
    talent_id: perfil.id,
    tipo: "referencia",
    referencia_nombre: nombre,
    referencia_telefono: telefono,
    descripcion,
  });
  if (error) return { error: ERROR };
  revalidatePath("/mi-perfil");
  return {
    aviso: "Listo. Alguien del equipo llamará a esa persona antes de mostrarla.",
  };
}

export async function subirArchivo(_p: Estado, datos: FormData): Promise<Estado> {
  const archivo = datos.get("archivo");
  const descripcion = texto(datos.get("descripcion"), 120);
  if (!(archivo instanceof File) || archivo.size === 0) return { error: "Elige una foto o un documento." };
  if (!TIPOS_ARCHIVO.includes(archivo.type)) return { error: "Solo fotos (JPG, PNG) o documentos PDF." };
  if (archivo.size > MAX_ARCHIVO)
    return {
      error: "El archivo pesa más de 10 MB. Intenta con una foto más liviana.",
    };
  if (descripcion.length < 2)
    return {
      error: "Cuéntanos qué muestra, por ejemplo «certificado del curso».",
    };

  const { supabase, perfil } = await sesion();
  const extension = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "application/pdf": "pdf",
  }[archivo.type];
  // La ruta empieza por el id del perfil: así lo exigen las reglas del bucket.
  const ruta = `${perfil.id}/${crypto.randomUUID()}.${extension}`;
  const { error: errorSubida } = await supabase.storage
    .from("evidencias")
    .upload(ruta, archivo, { contentType: archivo.type });
  if (errorSubida) return { error: ERROR };

  const { error } = await supabase.from("evidence").insert({
    talent_id: perfil.id,
    tipo: "archivo",
    archivo_path: ruta,
    descripcion,
  });
  if (error) {
    await supabase.storage.from("evidencias").remove([ruta]);
    return { error: ERROR };
  }
  revalidatePath("/mi-perfil");
  return { aviso: "Listo. El equipo lo revisará antes de mostrarlo." };
}

// Foto del perfil. Solo la ven las empresas si el perfil es visible o si la persona aceptó
// conocerlas; nunca entra al puntaje (regla 1).
const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp"];
const MAX_FOTO = 5 * 1024 * 1024;

export async function subirFoto(_p: Estado, datos: FormData): Promise<Estado> {
  const archivo = datos.get("foto");
  if (!(archivo instanceof File) || archivo.size === 0) return { error: "Elige una foto." };
  if (!TIPOS_FOTO.includes(archivo.type)) return { error: "Solo fotos JPG, PNG o WebP." };
  if (archivo.size > MAX_FOTO) return { error: "La foto pesa más de 5 MB. Intenta con una más liviana." };

  const { supabase, perfil } = await sesion();
  const { data: actual } = await supabase.from("talent_profiles").select("foto_path").eq("id", perfil.id).single();
  const extension = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  }[archivo.type];
  // Nombre nuevo en cada cambio: así ningún celular se queda mostrando la foto anterior.
  const ruta = `${perfil.id}/foto-${crypto.randomUUID()}.${extension}`;
  const { error: errorSubida } = await supabase.storage
    .from("fotos")
    .upload(ruta, archivo, { contentType: archivo.type });
  if (errorSubida) return { error: ERROR };

  const { error } = await supabase.from("talent_profiles").update({ foto_path: ruta }).eq("id", perfil.id);
  if (error) {
    await supabase.storage.from("fotos").remove([ruta]);
    return { error: ERROR };
  }
  if (actual?.foto_path) await supabase.storage.from("fotos").remove([actual.foto_path as string]);
  revalidatePath("/mi-perfil");
  return { aviso: "Foto guardada." };
}

export async function quitarFoto() {
  const { supabase, perfil } = await sesion();
  const { data: actual } = await supabase.from("talent_profiles").select("foto_path").eq("id", perfil.id).single();
  await supabase.from("talent_profiles").update({ foto_path: null }).eq("id", perfil.id);
  if (actual?.foto_path) await supabase.storage.from("fotos").remove([actual.foto_path as string]);
  revalidatePath("/mi-perfil");
}

export async function borrarEvidencia(datos: FormData) {
  const id = String(datos.get("id") ?? "");
  if (!UUID.test(id)) return;
  const { supabase } = await sesion();
  const { data } = await supabase.from("evidence").delete().eq("id", id).select("archivo_path").maybeSingle();
  if (data?.archivo_path) await supabase.storage.from("evidencias").remove([data.archivo_path as string]);
  revalidatePath("/mi-perfil");
}

export async function cambiarAutorizacion(datos: FormData) {
  const id = String(datos.get("id") ?? "");
  if (!UUID.test(id)) return;
  const { supabase } = await sesion();
  await supabase
    .from("evidence")
    .update({ autorizada_empresas: datos.get("autorizada") === "si" })
    .eq("id", id);
  revalidatePath("/mi-perfil");
}

// Descargar los propios datos (Ley 1581). La fecha de nacimiento y la autorización están en la
// parte que solo lee el equipo; el archivo explica cómo pedirlas.
export async function descargarDatos(): Promise<string> {
  const { supabase, user, perfil } = await sesion();
  const [perfilCompleto, ofertas, historias, huella, evidencias, ayudas, metas, seguimientos, pagos] = await Promise.all([
    supabase
      .from("talent_profiles")
      .select("nombre, ubicacion, oficio, resumen, visibilidad, estado, created_at, zona_local")
      .eq("id", perfil.id)
      .single(),
    supabase.from("talent_offers").select("tipo, horas_semana, modalidad, tarifa_esperada").eq("talent_id", perfil.id),
    supabase.from("stories").select("texto, origen, created_at").eq("talent_id", perfil.id),
    supabase.from("footprint_tags").select("capa, etiqueta, confirmada").eq("talent_id", perfil.id),
    supabase
      .from("evidence")
      .select("tipo, descripcion, referencia_nombre, referencia_telefono, estado, creado_en")
      .eq("talent_id", perfil.id),
    supabase.from("help_requests").select("canal, motivo, estado, creado_en").eq("user_id", user.id),
    supabase
      .from("wellbeing_preferences")
      .select("horas_meta, ingreso_meta, consentimiento_en")
      .eq("talent_id", perfil.id),
    supabase
      .from("wellbeing_checkins")
      .select("connection_id, energia, trato_respetuoso, pago_a_tiempo, quiere_contacto, creado_en")
      .eq("talent_id", perfil.id),
    supabase.from("talent_payout_preferences").select("metodo, celular, actualizado_en").eq("talent_id", perfil.id),
  ]);
  return JSON.stringify(
    {
      descargado_en: new Date().toISOString(),
      cuenta: { celular: user.phone ?? null, correo: user.email ?? null },
      perfil: perfilCompleto.data,
      formas_de_trabajar: ofertas.data,
      historias: historias.data,
      huella: huella.data,
      evidencias: evidencias.data,
      solicitudes_de_ayuda: ayudas.data,
      metas_privadas: metas.data,
      seguimiento_bienestar: seguimientos.data,
      como_recibir_pagos: pagos.data,
      nota: "Tu fecha de nacimiento y tu autorización de datos las guarda el equipo aparte. Puedes pedirlas desde Ayuda.",
    },
    null,
    2,
  );
}

export async function borrarCuenta(): Promise<Estado> {
  const { supabase, user, perfil } = await sesion();
  const admin = crearClienteAdmin();
  if (!admin) {
    await supabase.from("help_requests").insert({user_id:user.id,canal:"borrar_cuenta",motivo:"Solicitó borrar su cuenta. Falta limpiar los archivos y eliminar el acceso."});
    return { error: "El equipo debe completar el borrado. Conservamos la solicitud y tus referencias para hacerlo." };
  }
  try { await borrarArchivosPerfil(admin, perfil.id); }
  catch { return { error: "No pudimos terminar de borrar los archivos. Tu perfil sigue disponible para reintentar o pedir ayuda." }; }

  // Borra el perfil y, en cascada, ofertas, historias, huella, evidencias y datos privados.
  const { error } = await supabase.from("talent_profiles").delete().eq("id", perfil.id);
  if (error) return { error: ERROR };

  // El usuario de Auth solo se borra con la llave de servicio. Sin ella, el equipo lo termina.
  const { error: errorAcceso } = await admin.auth.admin.deleteUser(user.id);
  if (errorAcceso) {
    await supabase.from("help_requests").insert({
      user_id: user.id,
      canal: "borrar_cuenta",
      motivo: "Archivos y perfil eliminados. Falta eliminar su usuario de acceso.",
    });
  }
  await supabase.auth.signOut();
  redirect("/?cuenta=borrada");
}

// Cómo prefiere recibir sus pagos. Solo la preferencia: el número de una cuenta de banco se escribe
// en la página del proveedor de pagos, no en Kánna. Para Nequi o Daviplata, sin celular aparte se
// usa el mismo con el que entra.
const METODOS_PAGO = new Set(["nequi", "daviplata", "banco", "giro"]);

export async function guardarPreferenciaPago(_previo: Estado, datos: FormData): Promise<Estado> {
  const metodo = String(datos.get("metodo") ?? "");
  if (!METODOS_PAGO.has(metodo)) return { error: "Elige cómo quieres recibir tus pagos." };
  let celular: string | null = null;
  if ((metodo === "nequi" || metodo === "daviplata") && datos.get("mismo_celular") !== "si") {
    const normalizado = normalizarCelular(String(datos.get("celular") ?? ""));
    if (!normalizado) return { error: "Escribe los 10 números del celular. Empieza por 3, por ejemplo 300 123 4567." };
    celular = normalizado.slice(3); // sin el +57
  }
  if (MODO_DEMO) return { aviso: "En la demostración no se guarda nada." };
  const { supabase, perfil } = await sesion();
  const { error } = await supabase
    .from("talent_payout_preferences")
    .upsert({ talent_id: perfil.id, metodo, celular, actualizado_en: new Date().toISOString() });
  if (error) return { error: ERROR };
  revalidatePath("/mi-perfil", "layout");
  return { aviso: "Listo. Lo usaremos cuando tengas un acuerdo con pago." };
}
