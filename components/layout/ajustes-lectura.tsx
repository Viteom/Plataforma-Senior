"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

// Ajustes de lectura compartidos: el botón flotante de la app (accesibilidad.tsx) y el «Aa» de la
// cabecera de la web usan los mismos controles y la misma clave guardada. Los cambios viven en
// atributos de <html>; los estilos están en app/globals.css. public/letra-y-contraste.js los
// aplica antes de pintar.

export type Ajustes = { letra: "normal" | "grande" | "muy-grande"; contraste: boolean; enlaces: boolean };
export const POR_DEFECTO: Ajustes = { letra: "normal", contraste: false, enlaces: false };
export const CLAVE_ACCESIBILIDAD = "kanna-accesibilidad";

const LETRAS: { valor: Ajustes["letra"]; etiqueta: string; muestra: string }[] = [
  { valor: "normal", etiqueta: "Normal", muestra: "text-base" },
  { valor: "grande", etiqueta: "Grande", muestra: "text-lg" },
  { valor: "muy-grande", etiqueta: "Muy grande", muestra: "text-xl" },
];

function aplicar(a: Ajustes) {
  const raiz = document.documentElement;
  if (a.letra === "normal") delete raiz.dataset.letra;
  else raiz.dataset.letra = a.letra;
  if (a.contraste) raiz.dataset.contraste = "alto";
  else delete raiz.dataset.contraste;
  if (a.enlaces) raiz.dataset.enlaces = "subrayados";
  else delete raiz.dataset.enlaces;
}

function leer(): Ajustes {
  try {
    const crudo = JSON.parse(localStorage.getItem(CLAVE_ACCESIBILIDAD) ?? "{}") as Partial<Ajustes>;
    return {
      letra: LETRAS.some((l) => l.valor === crudo.letra) ? crudo.letra! : "normal",
      contraste: crudo.contraste === true,
      enlaces: crudo.enlaces === true,
    };
  } catch {
    return POR_DEFECTO;
  }
}

// Avisa a los otros controles abiertos en la misma pestaña (cabecera y botón flotante).
const EVENTO = "kanna:ajustes-lectura";

export function useAjustesLectura() {
  const [ajustes, setAjustes] = useState<Ajustes>(POR_DEFECTO);

  useEffect(() => {
    const sincronizar = () => setAjustes(leer());
    sincronizar();
    aplicar(leer());
    window.addEventListener(EVENTO, sincronizar);
    return () => window.removeEventListener(EVENTO, sincronizar);
  }, []);

  function cambiar(nuevo: Ajustes) {
    setAjustes(nuevo);
    aplicar(nuevo);
    try {
      localStorage.setItem(CLAVE_ACCESIBILIDAD, JSON.stringify(nuevo));
    } catch {
      // Sin almacenamiento (ventana privada): el cambio vale mientras dure la visita.
    }
    window.dispatchEvent(new Event(EVENTO));
  }

  return { ajustes, cambiar };
}

export function ControlesLectura({ ajustes, cambiar }: ReturnType<typeof useAjustesLectura>) {
  const cambiado = ajustes.letra !== "normal" || ajustes.contraste || ajustes.enlaces;
  return (
    <div className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-base font-bold">Tamaño de la letra</legend>
        {LETRAS.map((l) => {
          const activa = ajustes.letra === l.valor;
          return (
            <label
              key={l.valor}
              className={cn(
                "flex min-h-action cursor-pointer items-center gap-3 rounded-campo border-2 px-3 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                activa ? "border-primary bg-seleccion font-bold text-azul-oscuro" : "border-border",
              )}
            >
              <input
                type="radio"
                name="letra"
                className="sr-only"
                checked={activa}
                onChange={() => cambiar({ ...ajustes, letra: l.valor })}
              />
              <span aria-hidden className={cn("w-8 text-center font-bold", l.muestra)}>
                A
              </span>
              <span className="flex-1 text-base">{l.etiqueta}</span>
              {activa && <Check aria-hidden className="size-5 shrink-0" />}
            </label>
          );
        })}
      </fieldset>

      <Interruptor
        texto="Alto contraste"
        activo={ajustes.contraste}
        onCambiar={() => cambiar({ ...ajustes, contraste: !ajustes.contraste })}
      />
      <Interruptor
        texto="Subrayar los enlaces"
        activo={ajustes.enlaces}
        onCambiar={() => cambiar({ ...ajustes, enlaces: !ajustes.enlaces })}
      />

      <p className="text-base text-text-muted">Quedan guardados en este celular o computador.</p>

      {cambiado && (
        <button
          type="button"
          onClick={() => cambiar(POR_DEFECTO)}
          className="min-h-tap self-start text-base font-bold underline underline-offset-4"
        >
          Volver a como estaba
        </button>
      )}
    </div>
  );
}

function Interruptor({ texto, activo, onCambiar }: { texto: string; activo: boolean; onCambiar: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={activo}
      onClick={onCambiar}
      className={cn(
        "flex min-h-action items-center justify-between gap-3 rounded-campo border-2 px-3 text-left text-base",
        activo ? "border-primary bg-seleccion font-bold text-azul-oscuro" : "border-border",
      )}
    >
      {texto}
      <span className="shrink-0 text-base">{activo ? "Activado" : "Apagado"}</span>
    </button>
  );
}
