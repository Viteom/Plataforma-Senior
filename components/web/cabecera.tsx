"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";

import { ControlesLectura, useAjustesLectura } from "@/components/layout/ajustes-lectura";
import { NAVEGACION } from "@/lib/web/rutas";
import { cn } from "@/lib/utils";

import { ANCHO, BTN } from "./botones";
import { Dialogo } from "./dialogo";
import { HojaAyuda } from "./hoja-ayuda";

// Logo horizontal de Kánna, solo (la firma «by Vasees» va en el pie). Nunca se redibuja ni se deforma.
const LOGO = { src: "/marca/kanna-horizontal.svg", ancho: 4541, alto: 1215 };

type Abierto = "menu" | "ayuda" | "lectura" | null;

// Cabecera de la web (diseño 03): sticky y sólida, para que nunca tape el aviso de pruebas.
// Desde 1150 px: navegación, «Aa», Ayuda y Entrar. Debajo: Ayuda y Menú, siempre a la vista.
export function CabeceraWeb() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState<Abierto>(null);
  const cerrar = useCallback(() => setAbierto(null), []);
  const lectura = useAjustesLectura();
  const entrar = "/entrar";

  const activa = (href: string) => ruta === href || ruta.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-30 border-b border-text/5 bg-raised/95 backdrop-blur">
      <div className={cn(ANCHO, "flex min-h-[4.625rem] items-center justify-between gap-2 dos:min-h-[5.75rem]")}>
        <Link
          href="/"
          className="inline-flex min-h-action shrink-0 items-center rounded-md focus-visible:outline-primary"
        >
          <Image
            src={LOGO.src}
            alt="Kánna · Inicio"
            width={LOGO.ancho}
            height={LOGO.alto}
            priority
            unoptimized
            className="h-auto w-[clamp(7.5rem,34vw,9rem)] dos:w-[10rem]"
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1.5 menu:flex">
          {NAVEGACION.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={activa(n.href) ? "page" : undefined}
              className={cn(
                BTN.suave,
                "px-3.5",
                activa(n.href) && "bg-lila text-primary hover:bg-lila hover:text-primary",
              )}
            >
              {n.texto}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setAbierto("lectura")}
            aria-label="Ajustar letra y contraste"
            className={cn(BTN.suave, "hidden menu:inline-flex")}
          >
            Aa
          </button>
          <button type="button" onClick={() => setAbierto("ayuda")} className={cn(BTN.suave, "px-2.5 sm:px-4")}>
            Ayuda
          </button>
          <Link href={entrar} className={cn(BTN.linea, "hidden menu:inline-flex")}>
            Entrar
          </Link>
          <button
            type="button"
            onClick={() => setAbierto("menu")}
            aria-haspopup="dialog"
            className={cn(BTN.suave, "px-2.5 sm:px-4 menu:hidden")}
          >
            Menú
          </button>
        </div>
      </div>

      <Dialogo abierto={abierto === "menu"} onCerrar={cerrar} titulo="Menú">
        <nav aria-label="Menú" className="flex flex-col gap-2.5">
          {[{ href: "/", texto: "Inicio" }, ...NAVEGACION, { href: "/confianza", texto: "Confianza y privacidad" }].map(
            (n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={cerrar}
                aria-current={(n.href === "/" ? ruta === "/" : activa(n.href)) ? "page" : undefined}
                className="flex min-h-action w-full items-center rounded-[1.125rem] border-2 border-linea bg-raised px-5 text-xl font-bold hover:border-primary hover:bg-seleccion hover:text-azul-oscuro aria-[current=page]:border-primary aria-[current=page]:bg-seleccion aria-[current=page]:text-azul-oscuro"
              >
                {n.texto}
              </Link>
            ),
          )}
        </nav>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link href={entrar} onClick={cerrar} className={BTN.primario}>
            Entrar
          </Link>
          <button type="button" onClick={() => setAbierto("lectura")} className={BTN.linea}>
            Letra y contraste
          </button>
        </div>
      </Dialogo>

      <Dialogo abierto={abierto === "ayuda"} onCerrar={cerrar} titulo="¿Cómo te acompañamos?">
        <HojaAyuda alNavegar={cerrar} />
      </Dialogo>

      <Dialogo abierto={abierto === "lectura"} onCerrar={cerrar} titulo="Ajusta la lectura">
        <ControlesLectura {...lectura} />
        <button type="button" onClick={cerrar} className={cn(BTN.primario, "mt-6")}>
          Listo
        </button>
      </Dialogo>
    </header>
  );
}
