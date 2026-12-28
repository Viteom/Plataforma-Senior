"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

import { cn } from "@/lib/utils";

// Diálogo de la web: un <dialog> nativo con showModal(). El navegador atrapa el foco y cierra con
// Escape; al cerrar, el foco vuelve al botón que lo abrió (lo guarda al abrir). El título recibe el
// foco para que el lector de pantalla lo anuncie.
export function Dialogo({
  abierto,
  onCerrar,
  titulo,
  children,
  className,
}: {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const origen = useRef<HTMLElement | null>(null);
  const id = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) {
      origen.current = document.activeElement as HTMLElement | null;
      d.showModal();
      tituloRef.current?.focus();
    } else if (!abierto && d.open) {
      d.close();
    }
  }, [abierto]);

  // Cierre por Escape, por el botón o por navegación: devolver el foco a quien abrió.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const alCerrar = () => {
      onCerrar();
      const o = origen.current;
      if (o && document.contains(o)) o.focus();
    };
    d.addEventListener("close", alCerrar);
    return () => d.removeEventListener("close", alCerrar);
  }, [onCerrar]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      // Clic en el velo (fuera de la caja) cierra.
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className={cn(
        "dialogo-kanna m-auto max-h-[calc(100dvh-2rem)] w-[min(95%,37.5rem)] overflow-y-auto rounded-[1.75rem] bg-raised p-5 text-text sm:p-8",
        className,
      )}
    >
      {abierto && (
        <>
          <div className="flex items-center justify-between gap-3">
            <span className="text-lg font-bold">Kánna</span>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex min-h-action items-center gap-2 rounded-full px-4 text-lg font-bold hover:bg-azul-suave hover:text-azul-oscuro"
            >
              Cerrar
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <h2
            id={id}
            ref={tituloRef}
            tabIndex={-1}
            className="my-4 text-[clamp(2rem,1.6rem+1.4vw,2.9rem)] leading-[1.07] font-bold tracking-[-0.03em] focus:outline-none"
          >
            {titulo}
          </h2>
          {children}
        </>
      )}
    </dialog>
  );
}
