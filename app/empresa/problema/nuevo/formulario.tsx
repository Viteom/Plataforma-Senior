"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Campo, Input, Textarea } from "@/components/ui/campo";
import { useAccion } from "@/components/ui/use-accion";
import { borrarReto, leerReto } from "@/lib/empresa/borrador-reto";
import { formasContratar, modalidades } from "@/lib/formas";
import type { EntradaTaxonomia } from "@/lib/ia/huella";
import { PLAZOS } from "@/lib/reto";

import { crearNecesidad, type Estado } from "../../acciones";
import { Requisitos } from "./requisitos";

const opcion =
  "flex min-h-tap items-center gap-3 rounded-md border-2 border-border px-4 py-2 text-lg hover:bg-surface active:bg-surface-strong has-[:checked]:border-text has-[:checked]:bg-surface-strong has-[:checked]:font-bold";

export function FormularioProblema({ taxonomia }: { taxonomia: EntradaTaxonomia[] }) {
  const { estado, enviar: crear, pendiente: creando, alEnviar } = useAccion<Estado>(crearNecesidad, {});
  // El reto alimenta las sugerencias de requisitos mientras se escribe.
  const [reto, setReto] = useState("");
  const [intentado, setIntentado] = useState("");
  const [traido, setTraido] = useState(false);

  // Reto escrito antes de entrar (web, /organizaciones/reto): se trae de la pestaña, editable.
  useEffect(() => {
    const previo = leerReto();
    if (!previo.reto.trim()) return;
    setReto(previo.objetivo.trim() ? `${previo.reto.trim()}\n\nQué nos gustaría conseguir: ${previo.objetivo.trim()}` : previo.reto);
    setIntentado(previo.intentado);
    setTraido(true);
  }, []);

  return (
    <form
      action={crear}
      onSubmit={(e) => {
        alEnviar(e);
        // Al enviar el reto real con sesión, el borrador de la pestaña sobra. Si el servidor
        // rechaza algo, el texto sigue en el formulario (useAccion no lo vacía).
        borrarReto();
      }}
      className="flex flex-col gap-8"
    >
      {traido && (
        <p role="status" className="rounded-md bg-exito-fondo p-4 text-exito-texto">
          Trajimos el reto que escribiste antes de entrar. Revísalo y completa lo que falta.
        </p>
      )}
      <Campo
        id="problema"
        etiqueta="¿Qué reto necesitas resolver?"
        ayuda="Cuéntalo como se lo contarías a un colega. Ej.: Vamos a abrir una segunda planta y necesitamos cumplir con INVIMA en 6 meses."
      >
        {(p) => <Textarea {...p} name="problema" rows={5} value={reto} onChange={(e) => setReto(e.target.value)} />}
      </Campo>

      <Campo
        id="intentado"
        etiqueta="¿Qué han intentado hasta ahora? (opcional)"
        ayuda="Así la persona llega sabiendo lo que no funcionó."
      >
        {(p) => (
          <Textarea
            {...p}
            name="intentado"
            rows={3}
            maxLength={800}
            value={intentado}
            onChange={(e) => setIntentado(e.target.value)}
            className={`${p.className} min-h-28`}
          />
        )}
      </Campo>

      <fieldset>
        <legend className="mb-3 text-lg font-bold">¿Para cuándo lo necesitas?</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {PLAZOS.map(({ valor, etiqueta }) => (
            <label key={valor} className={opcion}>
              <input type="radio" name="plazo" value={valor} className="size-6 accent-[var(--color-primary)]" />
              {etiqueta}
            </label>
          ))}
        </div>
      </fieldset>

      <Requisitos taxonomia={taxonomia} reto={reto} />

      <fieldset>
        <legend className="mb-3 text-lg font-bold">¿Cómo lo quieres contratar?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {formasContratar.map(({ valor, etiqueta }) => (
            <label key={valor} className={opcion}>
              <input type="checkbox" name="formatos" value={valor} className="size-6 accent-[var(--color-primary)]" />
              {etiqueta}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-lg font-bold">¿Dónde?</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {modalidades.map(({ valor, etiqueta }, i) => (
            <label key={valor} className="flex min-h-tap items-center gap-3 text-lg">
              <input
                type="radio"
                name="modalidad"
                value={valor}
                defaultChecked={i === 0}
                className="size-6 accent-[var(--color-primary)]"
              />
              {valor === "remoto" ? "A distancia" : etiqueta}
            </label>
          ))}
        </div>
      </fieldset>

      <Campo id="ubicacion" etiqueta="Ciudad o región (opcional)">
        {(p) => <Input {...p} name="ubicacion" className={`${p.className} sm:max-w-md`} />}
      </Campo>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-3 text-lg font-bold">Condiciones para un trabajo digno</legend>
        <p>Kánna revisará la jornada, remuneración, descansos, acompañamiento y seguridad antes de enviar este reto.</p>
        <Campo id="jornada-reto" etiqueta="Horas totales a la semana">
          {(p) => <Input {...p} name="jornada_horas" type="number" min={1} max={48} required />}
        </Campo>
        <Campo
          id="pago-reto"
          etiqueta="Remuneración para la persona, en pesos"
          ayuda="Solo números. También nos ayuda a proponerte personas en tu rango."
        >
          {(p) => <Input {...p} name="remuneracion" type="number" min={1} max={1000000000} required />}
        </Campo>
        <label className="flex flex-col gap-2">
          El pago es
          <select name="remuneracion_unidad" className="min-h-action rounded-sm border-2 border-border bg-bg px-3">
            <option value="hora">Por hora</option>
            <option value="mes">Al mes</option>
            <option value="proyecto">Por proyecto</option>
          </select>
        </label>
        <Campo
          id="condiciones-reto"
          etiqueta="Descansos, tareas, exigencias y acompañamiento"
          ayuda="Describe qué exige el trabajo, qué pausas permite y quién acompaña. No pidas diagnósticos ni edades."
        >
          {(p) => <Textarea {...p} name="condiciones" required minLength={20} maxLength={1500} />}
        </Campo>
      </fieldset>
      {estado.error && (
        <p role="alert" className="font-bold text-danger">
          {estado.error}
        </p>
      )}
      <Button type="submit" disabled={creando} className="self-start">
        {creando ? "Enviando…" : "Enviar mi reto a revisión"}
      </Button>
    </form>
  );
}
