"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { esRutaWeb } from "@/lib/web/rutas";

import { ControlesLectura, useAjustesLectura } from "./ajustes-lectura";

// Ajustes de lectura en las pantallas de la app: agrandar la letra (lupa), alto contraste y
// subrayar los enlaces. El botón muestra «Aa», lo que hace, y no una figura de persona: los
// pictogramas de discapacidad o de bastón reducen a la gente a un estereotipo.
// En la web informativa no aparece: allí el mismo panel se abre desde la cabecera («Aa» o Menú),
// para no tapar lo que se está leyendo.
export function Accesibilidad() {
  const enWeb = esRutaWeb(usePathname());
  const [abierto, setAbierto] = useState(false);
  const lectura = useAjustesLectura();
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  if (enWeb) return null;

  return (
    <div data-no-leer className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom,0px))] left-3 z-40 print:hidden">
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls="panel-accesibilidad"
        onClick={() => setAbierto((v) => !v)}
        className="grid size-tap place-items-center rounded-full border-2 border-on-primary bg-primary text-on-primary shadow-float transition-transform duration-100 active:scale-[0.97]"
      >
        <span aria-hidden className="font-sans text-lg leading-none font-bold">
          Aa
        </span>
        <span className="sr-only">Ajustar la letra y el contraste</span>
      </button>

      {abierto && (
        <div
          id="panel-accesibilidad"
          role="dialog"
          aria-labelledby="titulo-accesibilidad"
          className="absolute bottom-14 left-0 flex max-h-[calc(100dvh-11rem)] w-[min(20rem,calc(100vw-1.5rem))] flex-col gap-4 overflow-y-auto rounded-lg border-2 border-text bg-raised p-4 font-sans text-text shadow-float"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="titulo-accesibilidad" className="text-lg font-bold">
              Letra y contraste
            </h2>
            <button
              type="button"
              onClick={() => {
                setAbierto(false);
                boton.current?.focus();
              }}
              aria-label="Cerrar los ajustes de letra"
              className="grid size-tap shrink-0 place-items-center rounded-full hover:bg-surface"
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>
          <ControlesLectura {...lectura} />
        </div>
      )}
    </div>
  );
}
