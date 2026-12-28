// Borrador del reto de una organización antes de entrar (diseño 03, recorrido de organizaciones).
// Igual que el de talento: solo en sessionStorage de la pestaña, nunca en la URL, registros ni
// analítica; vence a las 3 horas y se borra al enviar el reto real con sesión.

export type BorradorReto = { reto: string; intentado: string; objetivo: string; actualizado: number };

export const CLAVE_RETO = "kanna-borrador-reto";
const VIGENCIA_MS = 3 * 60 * 60 * 1000;
export const MAX_RETO = 1500;
export const MAX_DETALLE = 800;

export const retoVacio = (): BorradorReto => ({ reto: "", intentado: "", objetivo: "", actualizado: 0 });

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

export function leerReto(ahora = Date.now()): BorradorReto {
  try {
    const crudo = sessionStorage.getItem(CLAVE_RETO);
    if (!crudo) return retoVacio();
    const c = JSON.parse(crudo) as Record<string, unknown>;
    const r: BorradorReto = {
      reto: texto(c.reto, MAX_RETO),
      intentado: texto(c.intentado, MAX_DETALLE),
      objetivo: texto(c.objetivo, MAX_DETALLE),
      actualizado: typeof c.actualizado === "number" ? c.actualizado : 0,
    };
    if (!r.actualizado || ahora - r.actualizado > VIGENCIA_MS) {
      sessionStorage.removeItem(CLAVE_RETO);
      return retoVacio();
    }
    return r;
  } catch {
    return retoVacio();
  }
}

export function guardarReto(r: BorradorReto) {
  try {
    sessionStorage.setItem(CLAVE_RETO, JSON.stringify({ ...r, actualizado: Date.now() }));
  } catch {
    // Sin almacenamiento: el borrador vive mientras la página esté abierta.
  }
}

export function borrarReto() {
  try {
    sessionStorage.removeItem(CLAVE_RETO);
  } catch {
    // Nada que borrar.
  }
}
