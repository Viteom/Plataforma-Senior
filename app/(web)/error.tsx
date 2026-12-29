"use client";

import { ErrorPantalla } from "@/components/estados/error-pantalla";

// Error inesperado en esta área: se muestra dentro de su propio encabezado, con salida humana.
export default function ErrorArea({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto w-[min(93%,var(--container-web))] max-w-xl py-10">
      <ErrorPantalla reintentar={reset} inicio="/" />
    </div>
  );
}
