"use client";

import { ErrorPantalla } from "@/components/estados/error-pantalla";
import { Encabezado } from "@/components/layout/encabezado";

// Error fuera de las áreas (o en un layout de área): encabezado con Ayuda y la misma salida humana.
export default function ErrorGeneral({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <Encabezado />
      <main id="contenido" className="mx-auto w-full max-w-xl px-4 py-8">
        <ErrorPantalla reintentar={reset} />
      </main>
    </>
  );
}
