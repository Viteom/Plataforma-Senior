import type { Metadata } from "next";

import { VistaReservada, type EstadoCuenta } from "@/components/web/recorrido/talento";
import { MODO_DEMO } from "@/lib/demo";
import { crearClienteServidor } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Tu perfil reservado" };

// El servidor decide a dónde lleva «guardar»: entrar, crear el perfil o seguir a la historia.
// El borrador nunca llega aquí: sigue en la pestaña de la persona.
export default async function Vista() {
  let cuenta: EstadoCuenta = "sin-sesion";
  if (!MODO_DEMO) {
    const supabase = await crearClienteServidor();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data: perfil } = await supabase.from("talent_profiles").select("id").eq("user_id", user.id).maybeSingle();
      cuenta = perfil ? "con-perfil" : "sin-perfil";
    }
  }
  return <VistaReservada cuenta={cuenta} />;
}
