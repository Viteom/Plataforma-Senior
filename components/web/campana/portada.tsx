import { ShieldCheck } from "lucide-react";
import Image from "next/image";

import type { Imagen } from "@/lib/web/campana";
import { cn } from "@/lib/utils";

import { ANCHO } from "../botones";

// Bienvenida de campaña: panel de texto con el degradado «luz» y panel de imagen a su lado.
// Pasa a una columna a 900 px; en celular la acción va primero y la imagen después.
export function Portada({
  titulo,
  texto,
  acciones,
  nota,
  visual,
}: {
  titulo: React.ReactNode;
  texto: React.ReactNode;
  acciones: React.ReactNode;
  nota?: string;
  visual: React.ReactNode;
}) {
  return (
    <div className={cn(ANCHO, "grid gap-2.5 pt-1.5 dos:grid-cols-[1.19fr_1fr] dos:gap-3.5 dos:pt-3.5")}>
      <div className="panel-kanna fondo-luz flex flex-col justify-center px-5 py-7 sm:p-[clamp(1.625rem,3.2vw,3.5rem)]">
        <h1 className="titular-campana text-portada">{titulo}</h1>
        <p className="mt-5 mb-6 max-w-[46ch] text-[clamp(1.25rem,1.53vw,1.5rem)] leading-[1.45] sm:mt-6 sm:mb-7">
          {texto}
        </p>
        <div className="flex flex-wrap items-center gap-2.5 max-sm:[&>*]:w-full">{acciones}</div>
        {nota && <Nota className="mt-5">{nota}</Nota>}
      </div>
      {visual}
    </div>
  );
}

export function Nota({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-start gap-2.5 text-lg", className)}>
      <ShieldCheck aria-hidden className="mt-0.5 size-6 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

// Panel de imagen fija (Campo y oficios, Confianza). Cuadrado en celular, alto en escritorio.
export function FotoPortada({ imagen, children }: { imagen: Imagen; children?: React.ReactNode }) {
  return (
    <div className="panel-kanna isolate mx-auto aspect-square w-full max-w-[40.625rem] bg-lila dos:aspect-auto dos:min-h-[clamp(31.25rem,43vw,43.125rem)] dos:max-w-none">
      <Image
        src={imagen.src}
        alt={imagen.alt}
        fill
        priority
        sizes="(min-width: 900px) 45vw, 93vw"
        className="-z-10 object-cover"
      />
      {children}
    </div>
  );
}
