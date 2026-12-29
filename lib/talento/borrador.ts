import { esForma, type FormaContratar } from "@/lib/formas";

// Borrador de la historia antes de crear la cuenta (diseño 03, recorrido de talento).
//
// Dónde vive: solo en sessionStorage de esta pestaña. No va en la URL, ni en cookies, ni en
// registros, ni en analítica, y no sale al servidor hasta que la persona entra y guarda. Se borra
// al cerrar la pestaña (celulares compartidos), vence a las 3 horas y se elimina en cuanto el
// perfil o la historia quedan guardados con sesión.

export type BorradorTalento = {
  tema: number | null;
  historia: string;
  capacidad: string;
  formas: FormaContratar[];
  disponibilidad: string;
  tarifa: string;
  actualizado: number;
};

export const CLAVE_BORRADOR = "kanna-borrador-talento";
const VIGENCIA_MS = 3 * 60 * 60 * 1000;
export const MAX_HISTORIA = 2000;
export const MAX_CORTO = 120;

export const DISPONIBILIDADES = [
  "Por acordar",
  "Entre semana",
  "Fines de semana",
  "Ocasionalmente",
  "Solo a distancia",
] as const;

export const borradorVacio = (): BorradorTalento => ({
  tema: null,
  historia: "",
  capacidad: "",
  formas: [],
  disponibilidad: "Por acordar",
  tarifa: "",
  actualizado: 0,
});

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

// Lo guardado se revisa como cualquier entrada: otra pestaña o una extensión pudo cambiarlo.
export function sanear(crudo: unknown): BorradorTalento {
  const b = borradorVacio();
  if (!crudo || typeof crudo !== "object") return b;
  const c = crudo as Record<string, unknown>;
  return {
    tema: typeof c.tema === "number" && c.tema >= 0 && c.tema < 4 ? c.tema : null,
    historia: texto(c.historia, MAX_HISTORIA),
    capacidad: texto(c.capacidad, MAX_CORTO),
    formas: Array.isArray(c.formas) ? [...new Set(c.formas.filter(esForma))] : [],
    disponibilidad: DISPONIBILIDADES.includes(c.disponibilidad as (typeof DISPONIBILIDADES)[number])
      ? (c.disponibilidad as string)
      : "Por acordar",
    tarifa: texto(c.tarifa, MAX_CORTO),
    actualizado: typeof c.actualizado === "number" ? c.actualizado : 0,
  };
}

export function leerBorrador(ahora = Date.now()): BorradorTalento {
  try {
    const crudo = sessionStorage.getItem(CLAVE_BORRADOR);
    if (!crudo) return borradorVacio();
    const b = sanear(JSON.parse(crudo));
    if (!b.actualizado || ahora - b.actualizado > VIGENCIA_MS) {
      sessionStorage.removeItem(CLAVE_BORRADOR);
      return borradorVacio();
    }
    return b;
  } catch {
    return borradorVacio();
  }
}

export function guardarBorrador(b: BorradorTalento) {
  try {
    sessionStorage.setItem(CLAVE_BORRADOR, JSON.stringify({ ...sanear(b), actualizado: Date.now() }));
  } catch {
    // Sin almacenamiento (ventana privada o lleno): el borrador vive mientras la página esté abierta.
  }
}

export function borrarBorrador() {
  try {
    sessionStorage.removeItem(CLAVE_BORRADOR);
  } catch {
    // Nada que borrar.
  }
}

export const tieneTrabajo = (b: BorradorTalento) =>
  b.historia.trim().length > 0 || b.capacidad.trim().length > 0 || b.tarifa.trim().length > 0;
