"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";

// Botón de envío que se desactiva mientras su formulario está enviando (acción de servidor en
// `action`). Así un doble toque no manda la misma solicitud dos veces. Lo usa Button cuando es de
// tipo submit; los formularios con useAccion ya lo desactivan con su propio «pendiente».
export function BotonEnvio({ disabled, ...props }: React.ComponentProps<"button">) {
  const { pending } = useFormStatus();
  return <button {...props} disabled={disabled || pending} aria-busy={pending || undefined} />;
}
