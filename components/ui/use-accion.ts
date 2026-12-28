"use client";

import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";

export const SIN_CONEXION = "No hay conexión a internet. Lo que escribiste sigue aquí: envíalo cuando vuelva.";

// useActionState sin el reinicio automático de React 19: cuando un formulario usa `action`, React
// lo vacía al terminar, y tras un error la persona tendría que escribir todo de nuevo.
//
// Uso: <form action={enviar} onSubmit={alEnviar}>. Con la página cargada, alEnviar toma el envío
// (sin reinicio). Antes de que cargue, el navegador envía por POST a la misma acción del servidor,
// así que nada queda en la URL.
export function useAccion<E extends object>(accion: (previo: E, datos: FormData) => Promise<E>, inicial: E) {
  const [estado, enviar, pendiente] = useActionState<E, FormData>(
    accion as (previo: Awaited<E>, datos: FormData) => Promise<E>,
    inicial as Awaited<E>,
  );

  // Un segundo toque mientras la primera solicitud sigue en camino no manda otra: la marca se pone
  // antes de que React alcance a mostrar «pendiente» y se quita cuando llega la respuesta.
  const enCurso = useRef(false);
  useEffect(() => {
    if (!pendiente) enCurso.current = false;
  }, [pendiente, estado]);

  // Sin conexión no se intenta: el envío fallaría y la pantalla de error borraría lo escrito.
  const [sinConexion, setSinConexion] = useState(false);

  function alEnviar(e: React.FormEvent<HTMLFormElement>) {
    if (e.defaultPrevented) return; // otro manejador ya decidió (por ejemplo, validación)
    e.preventDefault();
    if (enCurso.current || pendiente) return;
    if (!navigator.onLine) {
      setSinConexion(true);
      return;
    }
    setSinConexion(false);
    enCurso.current = true;
    const datos = new FormData(e.currentTarget);
    startTransition(() => enviar(datos));
  }

  const visible = useMemo(
    () => (sinConexion ? { ...estado, error: SIN_CONEXION, aviso: undefined } : estado) as E,
    [estado, sinConexion],
  );
  return { estado: visible, enviar, pendiente, alEnviar };
}
