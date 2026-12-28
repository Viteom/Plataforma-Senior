"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

import { HISTORIAS_EJEMPLO } from "@/lib/web/campana";
import { cn } from "@/lib/utils";

import { BTN } from "../botones";
import { Dialogo } from "../dialogo";

const FONDOS = ["bg-surface", "bg-lila", "bg-menta"];

// «¿Para qué te buscan siempre a ti?»: tres historias de ejemplo. Cada una abre un diálogo con
// cómo se resolvió y la capacidad que aparece. Son ficticias y lo dicen.
export function HistoriasEjemplo({ indices = [0, 2, 3] }: { indices?: number[] }) {
  const [abierta, setAbierta] = useState<number | null>(null);
  const cerrar = useCallback(() => setAbierta(null), []);
  const h = abierta === null ? null : HISTORIAS_EJEMPLO[abierta];

  return (
    <>
      <ul className="mt-7 grid gap-2.5 dos:grid-cols-3 menu:gap-4">
        {indices.map((i, n) => {
          const e = HISTORIAS_EJEMPLO[i];
          return (
            <li
              key={e.area}
              className={cn("tarjeta-kanna flex flex-col items-start gap-[1.125rem] p-[1.375rem] menu:p-[1.875rem]", FONDOS[n % 3])}
            >
              <Image
                src={e.escena.src}
                alt={e.escena.alt}
                width={184}
                height={184}
                className="size-[5.75rem] rounded-[1.25rem] object-cover"
              />
              <p className="text-lg font-bold">{e.area}</p>
              <h3 className="titular-campana text-tarjeta">{e.situacion}</h3>
              <button type="button" onClick={() => setAbierta(i)} className={cn(BTN.blanco, "mt-auto hover:bg-primary hover:text-on-primary")}>
                Ver cómo se resolvió
                <ArrowUpRight aria-hidden className="size-5" />
              </button>
            </li>
          );
        })}
      </ul>

      <Dialogo abierto={h !== null} onCerrar={cerrar} titulo={h?.situacion ?? ""}>
        {h && (
          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-[0.9375rem] bg-lila px-3.5 py-2 text-lg font-bold">{h.area}</span>
            <p className="text-lg">{h.relato}</p>
            <p className="rounded-[1.25rem] bg-menta px-5 py-4 text-lg">
              Una capacidad que aparece en esta historia es <strong>{h.capacidad.toLowerCase()}</strong>.
            </p>
            <p className="text-lg text-text-muted">Historia ficticia. Puedes contar la tuya con tus propias palabras.</p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/talento/empezar" onClick={cerrar} className={BTN.primario}>
                Contar mi historia
              </Link>
              <Link href="/organizaciones/reto" onClick={cerrar} className={BTN.linea}>
                Tengo un reto
              </Link>
            </div>
          </div>
        )}
      </Dialogo>
    </>
  );
}
