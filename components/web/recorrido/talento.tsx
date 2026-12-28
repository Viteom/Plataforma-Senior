"use client";

import { ArrowRight, BriefcaseBusiness, Check, Clock, EyeOff, Hammer, Mic, Phone, ShieldCheck, Tractor } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";

import { Dictado } from "@/components/huella/dictado";
import { formasContratar, type FormaContratar } from "@/lib/formas";
import { borrarBorrador, DISPONIBILIDADES, MAX_CORTO, MAX_HISTORIA } from "@/lib/talento/borrador";
import { ETIQUETA_FORMA, HISTORIAS_EJEMPLO, TEMAS_HISTORIA } from "@/lib/web/campana";
import { cn } from "@/lib/utils";

import { BTN } from "../botones";
import { Dialogo } from "../dialogo";
import { Nota } from "../campana/portada";
import { useBorrador } from "./borrador-contexto";
import { CAMPO, CHIP, Mensaje, OPCION, Paso, SIN_ENVIO } from "./paso";

const BASE = "/talento/empezar";
const ICONOS = [BriefcaseBusiness, Hammer, Tractor, Clock];

// Los pasos que necesitan una historia mandan al editor si llegan sin ella (enlace directo o
// borrador vencido). Espera a leer la pestaña antes de decidir.
function useRequiereHistoria() {
  const { b, listo } = useBorrador();
  const router = useRouter();
  const falta = listo && !b.historia.trim();
  useEffect(() => {
    if (falta) router.replace(`${BASE}/historia`);
  }, [falta, router]);
  return listo && !falta;
}

// ── Paso 1: por dónde empezar ──
export function InicioHistoria() {
  const { actualizar } = useBorrador();
  const router = useRouter();
  return (
    <Paso
      paso={1}
      total={4}
      titulo="¿Por dónde quieres empezar?"
      texto="Elige una situación para recordar. Puedes cambiarla después y mezclar distintas trayectorias."
      volver={{ href: "/talento" }}
    >
      <div className="flex flex-col gap-2.5">
        {TEMAS_HISTORIA.map((t, i) => {
          const Icono = ICONOS[i];
          return (
            <button
              key={t.titulo}
              type="button"
              className={OPCION}
              onClick={() => {
                actualizar({ tema: i });
                router.push(`${BASE}/historia`);
              }}
            >
              <Icono aria-hidden className="size-7 shrink-0" />
              <span className="flex flex-col">
                <strong className="text-[1.3rem]">{t.titulo}</strong>
                <span className="text-lg leading-snug font-normal">{t.pregunta}</span>
              </span>
              <ArrowRight aria-hidden className="ml-auto size-6 shrink-0" />
            </button>
          );
        })}
      </div>
      <Link href="/ayuda#llameme" className={cn(BTN.fantasma, "mt-4")}>
        Prefiero que alguien me acompañe
      </Link>
      <Nota className="mt-5">
        Todavía no necesitas una cuenta. Lo que escribas se queda solo en esta pestaña hasta que decidas guardarlo.
      </Nota>
    </Paso>
  );
}

// ── Paso 2: contar la historia ──
export function EditorHistoria() {
  const { b, listo, actualizar } = useBorrador();
  const router = useRouter();
  const tema = TEMAS_HISTORIA[b.tema ?? 0];
  const [error, setError] = useState("");
  const [voz, setVoz] = useState(false);
  const [sinVoz, setSinVoz] = useState(false);
  const [reemplazar, setReemplazar] = useState(false);
  const cerrarReemplazo = useCallback(() => setReemplazar(false), []);
  const idError = useId();

  const ejemplo = HISTORIAS_EJEMPLO[tema.ejemplo];
  const usarEjemplo = () => {
    actualizar({ historia: ejemplo.relato, capacidad: ejemplo.capacidad });
    setReemplazar(false);
    setError("");
  };

  function continuar(e: React.FormEvent) {
    e.preventDefault();
    if (!b.historia.trim()) {
      setError("Escribe una frase o usa el ejemplo para continuar.");
      document.getElementById("historia")?.focus();
      return;
    }
    router.push(`${BASE}/capacidad`);
  }

  return (
    <Paso paso={2} total={4} titulo={tema.pregunta} texto={tema.ayuda} volver={{ href: BASE }}>
      <form action={SIN_ENVIO} onSubmit={continuar} noValidate>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={() => setVoz((v) => !v)} aria-expanded={voz} className={BTN.linea}>
            <Mic aria-hidden className="size-6" />
            Contarlo con mi voz
          </button>
          <Link href="/ayuda#llameme" className={BTN.linea}>
            <Phone aria-hidden className="size-6" />
            Pedir una llamada
          </Link>
        </div>

        {voz && (
          <div className="mt-4 flex flex-col gap-3 rounded-[1.25rem] bg-raised p-4">
            <p className="text-lg">
              Al tocar el micrófono, el navegador te pedirá permiso. Lo que digas aparece escrito abajo: puedes
              escucharte de nuevo, corregir o borrar antes de seguir. Nada se guarda en Kánna todavía.
            </p>
            {!sinVoz && (
              <Dictado
                onTexto={(t) =>
                  actualizar({ historia: `${b.historia ? `${b.historia.trimEnd()} ` : ""}${t}`.slice(0, MAX_HISTORIA) })
                }
                onNoSoportado={() => setSinVoz(true)}
              />
            )}
            {sinVoz && (
              <Mensaje tono="aviso">
                Este navegador no permite dictar. Puedes escribir aquí abajo o pedir una llamada y lo contamos juntos.
              </Mensaje>
            )}
          </div>
        )}

        <label htmlFor="historia" className="mt-5 block text-lg font-bold">
          Escribe lo que hiciste y qué cambió
        </label>
        <textarea
          id="historia"
          rows={6}
          maxLength={MAX_HISTORIA}
          value={b.historia}
          disabled={!listo}
          onChange={(e) => {
            actualizar({ historia: e.target.value });
            if (error) setError("");
          }}
          placeholder="Puedes empezar con «Una vez me pidieron…»"
          aria-invalid={error ? true : undefined}
          aria-describedby={`${idError} ayuda-historia`}
          className={cn(CAMPO, "resize-y")}
        />
        <p id={idError} role="alert" className="font-bold text-danger empty:hidden">
          {error}
        </p>
        <button
          type="button"
          onClick={() => (b.historia.trim() || b.capacidad.trim() ? setReemplazar(true) : usarEjemplo())}
          className={BTN.fantasma}
        >
          Usar una historia de ejemplo
        </button>
        <Mensaje className="mt-3">
          <p id="ayuda-historia">
            Evita nombres, teléfonos, fechas y datos privados. Tu texto se conserva al volver atrás y se borra al
            cerrar esta pestaña.
          </p>
        </Mensaje>
        <button type="submit" className={cn(BTN.primario, "mt-6")}>
          Reconocer lo que sé hacer
        </button>
      </form>

      <Dialogo abierto={reemplazar} onCerrar={cerrarReemplazo} titulo="¿Reemplazar tu historia?">
        <p className="text-lg">El ejemplo reemplazará la historia y la capacidad que escribiste.</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button type="button" onClick={cerrarReemplazo} className={BTN.primario}>
            Conservar mi texto
          </button>
          <button type="button" onClick={usarEjemplo} className={BTN.linea}>
            Reemplazar
          </button>
        </div>
      </Dialogo>
    </Paso>
  );
}

// ── Paso 3: nombrar la capacidad ──
export function RevisarCapacidad() {
  const { b, actualizar } = useBorrador();
  const router = useRouter();
  const listo = useRequiereHistoria();
  const [error, setError] = useState("");
  const ejemplo = HISTORIAS_EJEMPLO[TEMAS_HISTORIA[b.tema ?? 0].ejemplo];

  function continuar(e: React.FormEvent) {
    e.preventDefault();
    if (!b.capacidad.trim()) {
      setError("Escribe una capacidad para continuar.");
      document.getElementById("capacidad")?.focus();
      return;
    }
    router.push(`${BASE}/preferencias`);
  }

  return (
    <Paso
      paso={3}
      total={4}
      titulo="¿Cómo llamarías a lo que hiciste?"
      texto="Tu historia puede mostrar algo que sabes hacer, enseñar o prevenir. Elige tus propias palabras."
      volver={{ href: `${BASE}/historia` }}
    >
      {listo && (
        <form action={SIN_ENVIO} onSubmit={continuar} noValidate>
          <div className="rounded-[1.5625rem] bg-raised p-4 text-lg whitespace-pre-wrap [overflow-wrap:anywhere] sm:p-[1.375rem]">
            {b.historia}
          </div>
          <label htmlFor="capacidad" className="mt-5 block text-lg font-bold">
            Lo que sé hacer
          </label>
          <input
            id="capacidad"
            type="text"
            maxLength={MAX_CORTO}
            value={b.capacidad}
            onChange={(e) => {
              actualizar({ capacidad: e.target.value });
              if (error) setError("");
            }}
            placeholder={`Por ejemplo, ${ejemplo.capacidad.toLowerCase()}`}
            aria-invalid={error ? true : undefined}
            aria-describedby="error-capacidad ayuda-capacidad"
            className={CAMPO}
          />
          <p id="error-capacidad" role="alert" className="font-bold text-danger empty:hidden">
            {error}
          </p>
          <p id="ayuda-capacidad" className="text-lg">
            Si te cuesta nombrarlo, piensa en lo que podrías enseñarle a alguien mañana. Nadie lo escribe por ti: tú
            decides cómo se llama.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="submit" className={BTN.primario}>
              Elegir cómo participar
            </button>
            <Link href={`${BASE}/historia`} className={BTN.linea}>
              Corregir mi historia
            </Link>
          </div>
        </form>
      )}
    </Paso>
  );
}

// ── Paso 4: cómo participar ──
export function PreferenciasTrabajo() {
  const { b, actualizar } = useBorrador();
  const listo = useRequiereHistoria();

  const alternar = (f: FormaContratar) =>
    actualizar({ formas: b.formas.includes(f) ? b.formas.filter((x) => x !== f) : [...b.formas, f] });

  return (
    <Paso
      paso={4}
      total={4}
      titulo="¿Cómo te gustaría participar?"
      texto="Puedes elegir varias formas y cambiar de idea más adelante."
      volver={{ href: `${BASE}/capacidad` }}
    >
      {listo && (
        <>
          <fieldset>
            <legend className="mb-3 text-lg font-bold">Formas de participar</legend>
            <div className="flex flex-wrap gap-2">
              {formasContratar.map((f) => {
                const elegida = b.formas.includes(f.valor);
                return (
                  <button
                    key={f.valor}
                    type="button"
                    aria-pressed={elegida}
                    onClick={() => alternar(f.valor)}
                    className={CHIP}
                  >
                    {elegida && <Check aria-hidden className="size-5" />}
                    {ETIQUETA_FORMA[f.valor]}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label htmlFor="disponibilidad" className="mt-6 block text-lg font-bold">
            Disponibilidad
          </label>
          <select
            id="disponibilidad"
            value={b.disponibilidad}
            onChange={(e) => actualizar({ disponibilidad: e.target.value })}
            className={CAMPO}
          >
            {DISPONIBILIDADES.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <label htmlFor="tarifa" className="mt-4 block text-lg font-bold">
            Tarifa orientativa en pesos colombianos (opcional)
          </label>
          <input
            id="tarifa"
            type="text"
            inputMode="text"
            maxLength={MAX_CORTO}
            value={b.tarifa}
            onChange={(e) => actualizar({ tarifa: e.target.value })}
            aria-describedby="ayuda-tarifa"
            className={CAMPO}
          />
          <p id="ayuda-tarifa" className="text-lg">
            Tú decides cuánto cobrar. Kánna no te sugiere un precio.
          </p>

          <Link href={`${BASE}/vista`} className={cn(BTN.primario, "mt-6")}>
            Ver mi perfil reservado
          </Link>
        </>
      )}
    </Paso>
  );
}

// Tarjeta del perfil reservado: lo que vería una organización. Sin nombre, foto, contacto ni edad.
export function TarjetaReservada() {
  const { b } = useBorrador();
  return (
    <article className="mt-5 rounded-[1.5625rem] bg-raised p-4 sm:p-[1.375rem]">
      <span className="inline-flex items-center gap-2 rounded-[0.9375rem] bg-lila px-3.5 py-2 text-lg font-bold">
        <EyeOff aria-hidden className="size-5" />
        Perfil reservado
      </span>
      <h2 className="titular-campana mt-[1.125rem] text-tarjeta [overflow-wrap:anywhere]">{b.capacidad}</h2>
      <p className="my-2 text-lg whitespace-pre-wrap [overflow-wrap:anywhere]">{b.historia}</p>
      <dl className="mt-3 grid gap-1 text-lg">
        <div>
          <dt className="inline font-bold">Formas de participar · </dt>
          <dd className="inline">{b.formas.map((f) => ETIQUETA_FORMA[f]).join(", ") || "Por acordar"}</dd>
        </div>
        <div>
          <dt className="inline font-bold">Disponibilidad · </dt>
          <dd className="inline">{b.disponibilidad}</dd>
        </div>
        <div>
          <dt className="inline font-bold">Tarifa · </dt>
          <dd className="inline [overflow-wrap:anywhere]">{b.tarifa.trim() || "Por acordar"}</dd>
        </div>
      </dl>
    </article>
  );
}

export type EstadoCuenta = "sin-sesion" | "sin-perfil" | "con-perfil";

// ── Vista: revisar antes de entrar ──
export function VistaReservada({ cuenta }: { cuenta: EstadoCuenta }) {
  const router = useRouter();
  const listo = useRequiereHistoria();
  const [descartar, setDescartar] = useState(false);
  const cerrarDescartar = useCallback(() => setDescartar(false), []);

  const destino = cuenta === "sin-sesion" ? "/entrar" : cuenta === "sin-perfil" ? "/perfil/nuevo" : "/huella";
  const textoGuardar = cuenta === "sin-sesion" ? "Entrar para guardar" : "Seguir para guardar";

  return (
    <Paso
      titulo="¿Te reconoces en esta historia?"
      texto="Así se vería tu experiencia. Revisa que tu texto no revele tu identidad."
      volver={{ href: `${BASE}/preferencias` }}
    >
      {listo && (
        <>
          <TarjetaReservada />
          <Nota className="mt-5">
            Tu nombre solo se muestra a una organización verificada cuando aceptas conversar. Nunca te pediremos dinero.
          </Nota>

          <Mensaje className="mt-5">
            <p className="flex items-start gap-2.5">
              <ShieldCheck aria-hidden className="mt-0.5 size-6 shrink-0" />
              <span>
                {cuenta === "sin-sesion"
                  ? "Para guardar necesitas entrar con un código, sin contraseña. Tu borrador te espera en esta pestaña. "
                  : "Ya entraste. "}
                <strong>Guardar no es publicar:</strong> antes de que una organización vea tu perfil, eliges quién lo ve
                y confirmas.
              </span>
            </p>
          </Mensaje>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href={destino} className={BTN.primario}>
              {textoGuardar}
              <ArrowRight aria-hidden className="size-6" />
            </Link>
            <Link href={`${BASE}/historia`} className={BTN.linea}>
              Editar historia
            </Link>
            <Link href={`${BASE}/preferencias`} className={BTN.fantasma}>
              Cambiar preferencias
            </Link>
          </div>
          <button type="button" onClick={() => setDescartar(true)} className={cn(BTN.fantasma, "mt-2")}>
            Borrar este borrador
          </button>
        </>
      )}

      <Dialogo abierto={descartar} onCerrar={cerrarDescartar} titulo="¿Borrar el borrador?">
        <p className="text-lg">Se borran la historia, la capacidad y tus preferencias de esta pestaña. No se puede deshacer.</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button type="button" onClick={cerrarDescartar} className={BTN.primario}>
            Conservar
          </button>
          <button
            type="button"
            onClick={() => {
              // Se borra lo guardado en la pestaña y se sale; el estado en pantalla se va con la página.
              borrarBorrador();
              router.push("/talento");
            }}
            className={BTN.linea}
          >
            Borrar y salir
          </button>
        </div>
      </Dialogo>
    </Paso>
  );
}
