"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import {
  borradorVacio,
  borrarBorrador,
  guardarBorrador,
  leerBorrador,
  tieneTrabajo,
  type BorradorTalento,
} from "@/lib/talento/borrador";

type Valor = {
  b: BorradorTalento;
  /** Ya se leyó lo guardado en la pestaña (antes de eso no se redirige ni se pinta vacío). */
  listo: boolean;
  actualizar: (parcial: Partial<BorradorTalento>) => void;
  borrar: () => void;
};

const Contexto = createContext<Valor | null>(null);

// Estado del recorrido de talento, compartido entre pasos y guardado en la pestaña
// (lib/talento/borrador.ts). Avisa antes de cerrar o recargar si hay texto escrito.
export function ProveedorBorrador({ children }: { children: React.ReactNode }) {
  const [b, setB] = useState<BorradorTalento>(borradorVacio);
  const [listo, setListo] = useState(false);
  const actual = useRef(b);

  useEffect(() => {
    const leido = leerBorrador();
    actual.current = leido;
    setB(leido);
    setListo(true);
  }, []);

  useEffect(() => {
    if (!listo || !tieneTrabajo(b)) return;
    const avisar = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [b, listo]);

  const actualizar = useCallback((parcial: Partial<BorradorTalento>) => {
    const nuevo = { ...actual.current, ...parcial };
    actual.current = nuevo;
    setB(nuevo);
    guardarBorrador(nuevo);
  }, []);

  const borrar = useCallback(() => {
    borrarBorrador();
    actual.current = borradorVacio();
    setB(actual.current);
  }, []);

  const valor = useMemo(() => ({ b, listo, actualizar, borrar }), [b, listo, actualizar, borrar]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useBorrador() {
  const v = useContext(Contexto);
  if (!v) throw new Error("useBorrador va dentro de ProveedorBorrador");
  return v;
}
