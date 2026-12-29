"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { HISTORIAS_EJEMPLO } from "@/lib/web/campana";

// Carrusel de retratos de campaña. No avanza solo: la persona decide cuándo pasar. La etiqueta
// cambia en una región «polite» para que el lector de pantalla la anuncie sin interrumpir.
export function CarruselHistorias({ inicio = 0 }: { inicio?: number }) {
  const [i, setI] = useState(inicio);
  const total = HISTORIAS_EJEMPLO.length;
  const h = HISTORIAS_EJEMPLO[i];
  const mover = (d: number) => setI((x) => (x + d + total) % total);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Historias de ejemplo"
      className="panel-kanna isolate mx-auto aspect-square w-full max-w-[40.625rem] bg-lila dos:aspect-auto dos:min-h-[clamp(31.25rem,43vw,43.125rem)] dos:max-w-none"
    >
      <Image
        key={h.retrato.src}
        src={h.retrato.src}
        alt={h.retrato.alt}
        fill
        priority={i === inicio}
        sizes="(min-width: 900px) 45vw, 93vw"
        className="-z-10 object-cover"
      />
      <div
        aria-live="polite"
        className="absolute bottom-[4%] left-[4%] grid max-w-[92%] justify-items-start gap-1.5 sm:bottom-[6%] sm:left-[5%] sm:max-w-[68%] dos:max-menu:bottom-[6.25rem] dos:max-menu:max-w-[90%]"
      >
        <span className="sr-only">
          Historia {i + 1} de {total}:
        </span>
        <span className="rounded-[0.9375rem] bg-raised px-3.5 py-2 text-lg font-bold">{h.area}</span>
        <span className="titular-campana rounded-[0.9375rem] bg-menta px-3.5 py-2 text-[clamp(1.15rem,1rem+0.8vw,1.52rem)] tracking-[-0.025em]">
          {h.capacidad}
        </span>
      </div>
      <div className="absolute top-[4%] right-[4%] flex flex-col gap-1.5 sm:top-auto sm:right-[5%] sm:bottom-[6%] sm:flex-row dos:max-menu:right-auto dos:max-menu:bottom-6 dos:max-menu:left-[5%]">
        <button
          type="button"
          onClick={() => mover(-1)}
          aria-label="Historia anterior"
          className="grid size-action place-items-center rounded-full bg-raised hover:bg-lila"
        >
          <ArrowLeft aria-hidden className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => mover(1)}
          aria-label="Historia siguiente"
          className="grid size-action place-items-center rounded-full bg-raised hover:bg-lila"
        >
          <ArrowRight aria-hidden className="size-6" />
        </button>
      </div>
    </section>
  );
}
