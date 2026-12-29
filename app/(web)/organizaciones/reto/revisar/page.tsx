import type { Metadata } from "next";

import { RevisarReto } from "@/components/web/recorrido/organizacion";
import { MODO_DEMO } from "@/lib/demo";
import { crearClienteServidor } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Revisar mi reto", robots: { index: false, follow: true } };

// Con sesión de organización, «enviar» lleva al formulario real (que valida rol y verificación en
// el servidor); sin sesión, a entrar. El texto del reto nunca pasa por aquí.
export default async function Revisar() {
  let conSesion = false;
  if (!MODO_DEMO) {
    const supabase = await crearClienteServidor();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data: fila } = await supabase.from("user_roles").select("rol").eq("user_id", user.id).maybeSingle();
      conSesion = fila?.rol === "empresa";
    }
  }
  return <RevisarReto conSesion={conSesion} />;
}
