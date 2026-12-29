import type { Pregunta } from "@/lib/web/campana";
import { cn } from "@/lib/utils";

import { ANCHO } from "../botones";

// Piezas de sección de la campaña: grupo con titular, banda verde noche y preguntas.

export function Grupo({
  id,
  titulo,
  texto,
  children,
  className,
}: {
  id?: string;
  titulo: string;
  texto?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  const idTitulo = id ? `${id}-titulo` : undefined;
  return (
    <section id={id} aria-labelledby={idTitulo} className={cn(ANCHO, "jump py-10 dos:py-16", className)}>
      <h2 id={idTitulo} className="titular-campana max-w-[28ch] text-campana">
        {titulo}
      </h2>
      {texto && <p className="mt-4 max-w-[65ch] text-xl">{texto}</p>}
      {children}
    </section>
  );
}

export function Banda({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn(ANCHO, "my-10 dos:my-16")}>
      <div
        className={cn(
          "panel-kanna grid gap-3 bg-deep p-5 text-on-deep sm:p-7 dos:grid-cols-2 dos:items-center dos:gap-12 dos:p-[3.125rem]",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function PasosBanda({ pasos }: { pasos: [titulo: string, texto: string][] }) {
  return (
    <ol>
      {pasos.map(([t, p], i) => (
        <li key={t} className="flex gap-2.5 border-b border-on-deep/40 py-5 sm:gap-5">
          <span aria-hidden className="text-xl font-bold text-menta">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-[1.45rem] leading-tight font-bold">{t}</p>
            <p className="mt-1 text-lg">{p}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PreguntasCampana({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <div className="mt-6">
      {preguntas.map(([p, r]) => (
        <details key={p} className="border-b border-linea py-3.5">
          <summary className="min-h-action py-3.5 text-[1.38rem] font-bold">{p}</summary>
          <p className="mb-4 max-w-[65ch] text-xl">{r}</p>
        </details>
      ))}
    </div>
  );
}
