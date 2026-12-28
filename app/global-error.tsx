"use client";

import "./globals.css";

import { ErrorPantalla } from "@/components/estados/error-pantalla";

// Último recurso: falló el layout raíz. Reemplaza toda la página, así que trae su propio html.
export default function ErrorGlobal({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="es-CO">
      <body className="min-h-dvh bg-bg text-text antialiased">
        <main id="contenido" className="mx-auto w-full max-w-xl px-4 py-8">
          <ErrorPantalla reintentar={reset} />
        </main>
      </body>
    </html>
  );
}
