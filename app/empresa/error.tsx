"use client";

import { ErrorPantalla } from "@/components/estados/error-pantalla";

// Error inesperado en esta área: se muestra dentro de su propio encabezado, con salida humana.
export default function ErrorArea({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <ErrorPantalla reintentar={reset} inicio="/empresa" />
  );
}
