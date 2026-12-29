// Botones de la campaña (diseño 03): pastilla de 56 px, Atkinson negrita de 18 px.
// Primario en azul, línea con borde, blanco sobre bandas oscuras y fantasma subrayado.
const BASE =
  "inline-flex min-h-action max-w-full items-center justify-center gap-2.5 rounded-full text-lg leading-tight font-bold transition-colors duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

export const BTN = {
  primario: `${BASE} bg-primary px-6 text-on-primary hover:bg-primary-hover`,
  linea: `${BASE} border-[1.5px] border-text bg-raised px-5 text-text hover:bg-azul-suave hover:text-azul-oscuro`,
  blanco: `${BASE} bg-raised px-5 text-text hover:bg-menta`,
  fantasma: `${BASE} px-4 text-text underline underline-offset-4 hover:bg-azul-suave hover:text-azul-oscuro`,
  suave: `${BASE} px-4 text-text hover:bg-azul-suave hover:text-azul-oscuro`,
};

// Contenedor de la web: un solo par de márgenes, 93 % del ancho hasta 1456 px.
export const ANCHO = "mx-auto w-[min(93%,var(--container-web))]";
