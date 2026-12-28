// Rutas de la web informativa (grupo app/(web)): llevan la cabecera de campaña con Ayuda, «Aa» y
// Menú. Las pantallas de la app conservan sus propios controles flotantes.
const PREFIJOS_WEB = ["/talento", "/organizaciones", "/campo", "/confianza"];

export function esRutaWeb(ruta: string | null): boolean {
  if (!ruta) return false;
  if (ruta === "/") return true;
  return PREFIJOS_WEB.some((p) => ruta === p || ruta.startsWith(`${p}/`));
}

// Navegación principal de la web (diseño 03).
export const NAVEGACION = [
  { href: "/talento", texto: "Para mí" },
  { href: "/organizaciones", texto: "Para organizaciones" },
  { href: "/campo", texto: "Campo y oficios" },
] as const;
