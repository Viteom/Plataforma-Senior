"use client";

import { ShieldAlert } from "lucide-react";
import { useSearchParams } from "next/navigation";

// Acceso denegado (diseño 03, etapa 6). El middleware manda a cada rol a su inicio cuando abre una
// página de otra área, con ?motivo=sin-permiso; aquí se dice en palabras qué pasó y qué hacer.
// Sin sesión, la pantalla de entrar muestra su propio aviso (?motivo=sesion).
export function AvisoAcceso() {
  const motivo = useSearchParams().get("motivo");
  if (motivo !== "sin-permiso") return null;
  return (
    <p role="status" className="flex items-start justify-center gap-2 bg-lila px-4 py-3 text-base text-text">
      <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
      <span>
        <span className="font-bold">Esa página es de otra área de Kánna.</span> Te trajimos a tu inicio. Si crees que
        deberías verla, pide ayuda.
      </span>
    </p>
  );
}
