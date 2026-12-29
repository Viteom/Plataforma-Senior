"use client";

import { RotateCw, TriangleAlert, WifiOff } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  /** reset() de Next: vuelve a pedir la pantalla sin recargar todo. */
  reintentar: () => void;
  /** A dónde lleva «Ir al inicio» en esta área. */
  inicio?: string;
};

// Error inesperado de una pantalla (error.tsx de cada área). No muestra detalles técnicos ni el
// identificador del error: solo qué hacer. Si se cayó la conexión, lo dice. Lo que la persona ya
// había guardado no se pierde, y siempre hay una salida humana.
export function ErrorPantalla({ reintentar, inicio = "/" }: Props) {
  const titulo = useRef<HTMLHeadingElement>(null);
  const [sinConexion, setSinConexion] = useState(false);

  useEffect(() => {
    setSinConexion(typeof navigator !== "undefined" && !navigator.onLine);
    titulo.current?.focus();
  }, []);

  const Icono = sinConexion ? WifiOff : TriangleAlert;
  return (
    <div className="flex flex-col gap-6 py-4">
      <Icono aria-hidden className="size-12" />
      <div className="flex flex-col gap-3">
        <h1 ref={titulo} tabIndex={-1} className="text-2xl focus:outline-none lg:text-3xl">
          {sinConexion ? "No hay conexión a internet" : "Algo no cargó bien"}
        </h1>
        <p className="max-w-prose text-lg">
          {sinConexion
            ? "Revisa los datos o el wifi y vuelve a intentar."
            : "No es tu culpa. Vuelve a intentar en un momento."}{" "}
          Lo que ya habías guardado no se pierde.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <Button type="button" ancho="completo" onClick={reintentar}>
          <RotateCw aria-hidden />
          Volver a intentar
        </Button>
        <Button asChild variant="secundario" ancho="completo">
          <Link href="/ayuda#llameme">Quiero que me llamen</Link>
        </Button>
        <Link href={inicio} className="inline-flex min-h-tap items-center self-center font-bold underline underline-offset-4">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
