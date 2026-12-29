"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { BTN } from "../botones";
import { Dialogo } from "../dialogo";
import { HojaAyuda } from "../hoja-ayuda";

// Marco de cada paso de los recorridos (talento y organizaciones): volver, pedir ayuda, el avance
// y un panel con el título. El título recibe el foco al llegar, para que se anuncie.
export function Paso({
  paso,
  total,
  titulo,
  texto,
  volver,
  children,
}: {
  paso?: number;
  total?: number;
  titulo: string;
  texto?: React.ReactNode;
  volver: { href: string; texto?: string };
  children: React.ReactNode;
}) {
  const [ayuda, setAyuda] = useState(false);
  const cerrar = useCallback(() => setAyuda(false), []);
  const tituloRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    tituloRef.current?.focus({ preventScroll: true });
  }, [titulo]);

  return (
    <div className="mx-auto my-3 w-[min(93%,53.75rem)] dos:my-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 dos:mb-9">
        <Link href={volver.href} className={BTN.fantasma}>
          <ArrowLeft aria-hidden className="size-5" />
          {volver.texto ?? "Volver"}
        </Link>
        <button type="button" onClick={() => setAyuda(true)} className={BTN.linea}>
          Pedir ayuda
        </button>
      </div>
      <div className="panel-kanna bg-surface p-5 sm:p-[clamp(1.5rem,4vw,3.75rem)]">
        {paso && total && (
          <>
            <p className="font-bold">
              Paso {paso} de {total}
            </p>
            <div className="mt-3 mb-6 flex gap-1.5" aria-hidden>
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < paso ? "bg-primary" : "bg-linea")} />
              ))}
            </div>
          </>
        )}
        <h1
          ref={tituloRef}
          tabIndex={-1}
          className="my-4 text-paso font-bold tracking-[-0.03em] [overflow-wrap:anywhere] focus:outline-none"
        >
          {titulo}
        </h1>
        {texto && <p className="my-4 max-w-[65ch] text-xl">{texto}</p>}
        {children}
      </div>

      <Dialogo abierto={ayuda} onCerrar={cerrar} titulo="¿Cómo te acompañamos?">
        <HojaAyuda alNavegar={cerrar} />
      </Dialogo>
    </div>
  );
}

// Aviso suave (menta) o de cuidado (amarillo claro) dentro de un paso.
export function Mensaje({
  children,
  tono = "menta",
  className,
}: {
  children: React.ReactNode;
  tono?: "menta" | "aviso";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.25rem] px-5 py-4 text-lg [overflow-wrap:anywhere]",
        tono === "menta" ? "bg-menta" : "bg-aviso",
        className,
      )}
    >
      {children}
    </div>
  );
}

// Opción grande (tarjeta-botón) para elegir un camino.
export const OPCION =
  "flex w-full min-h-action items-center gap-4 rounded-[1.125rem] border-2 border-linea bg-raised p-4 text-left hover:border-primary hover:bg-seleccion hover:text-azul-oscuro sm:gap-[1.125rem] sm:p-[1.125rem]";

// Chip para elegir varias (aria-pressed).
export const CHIP =
  "inline-flex min-h-action items-center justify-center gap-2 rounded-full border-2 border-border bg-raised px-[1.125rem] text-lg font-bold aria-pressed:border-deep aria-pressed:bg-deep aria-pressed:text-on-deep";

// Campo de texto de la campaña.
export const CAMPO =
  "my-2 block w-full min-h-action rounded-campo border-[1.5px] border-border bg-raised p-[0.9375rem] text-xl leading-[1.4] text-text aria-[invalid=true]:border-danger";

// Los borradores nunca salen de la pestaña. Con una acción de función, React no deja que el
// formulario se envíe por GET (a la URL) ni por POST si alguien lo usa antes de que cargue la
// página; ya cargada, onSubmit lo maneja todo en el navegador.
export const SIN_ENVIO = () => {};
