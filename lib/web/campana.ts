// Contenido de la campaña Kánna by Vasees (diseño de producto 03).
// Las historias son ficticias y los retratos, imágenes ilustrativas generadas para la campaña:
// nunca se presentan como perfiles, clientes ni testimonios reales. Se rotulan como ejemplos.

import type { FormaContratar } from "@/lib/formas";

export type Imagen = { src: string; ancho: number; alto: number; alt: string };

export const RETRATOS_CAMPANA: Imagen[] = [
  {
    src: "/web/campana/retrato-1.webp",
    ancho: 627,
    alto: 627,
    alt: "Retrato ilustrativo de una mujer de cabello canoso y gafas que sonríe con los brazos cruzados",
  },
  {
    src: "/web/campana/retrato-2.webp",
    ancho: 627,
    alto: 627,
    alt: "Retrato ilustrativo de un hombre de barba canosa con camiseta verde que sonríe",
  },
  {
    src: "/web/campana/retrato-3.webp",
    ancho: 627,
    alto: 627,
    alt: "Retrato ilustrativo de una mujer de cabello largo con chaqueta amarilla que mira de lado",
  },
  {
    src: "/web/campana/retrato-4.webp",
    ancho: 627,
    alto: 627,
    alt: "Retrato ilustrativo de un hombre con gafas y camisa azul que explica algo con las manos",
  },
];

export const ESCENAS_CAMPANA: Imagen[] = [
  {
    src: "/web/campana/escena-1.webp",
    ancho: 627,
    alto: 627,
    alt: "Escena ilustrativa de una modista que sonríe frente a su máquina de coser",
  },
  {
    src: "/web/campana/escena-2.webp",
    ancho: 627,
    alto: 627,
    alt: "Escena ilustrativa de un caficultor que recoge granos maduros en su cultivo",
  },
  {
    src: "/web/campana/escena-3.webp",
    ancho: 627,
    alto: 627,
    alt: "Escena ilustrativa de una mujer que revisa cuentas en una oficina junto a una compañera joven",
  },
  {
    src: "/web/campana/escena-4.webp",
    ancho: 627,
    alto: 627,
    alt: "Escena ilustrativa de un técnico que enseña a una aprendiz a manejar un torno",
  },
];

export type HistoriaEjemplo = {
  area: string;
  capacidad: string;
  situacion: string;
  relato: string;
  forma: FormaContratar;
  retrato: Imagen;
  escena: Imagen;
};

export const HISTORIAS_EJEMPLO: HistoriaEjemplo[] = [
  {
    area: "Confección",
    capacidad: "Enseñar a ajustar máquinas",
    situacion: "La costura se abre al lavar.",
    relato:
      "Ajusté la tensión del hilo y probé la prenda en tres lavadas. Después enseñé al equipo a repetir el ajuste.",
    forma: "experiencia",
    retrato: RETRATOS_CAMPANA[0],
    escena: ESCENAS_CAMPANA[0],
  },
  {
    area: "Producción",
    capacidad: "Organizar turnos",
    situacion: "Los pedidos salen tarde.",
    relato:
      "Organicé los turnos según los pedidos pendientes. El equipo pudo entregar el siguiente lote a tiempo.",
    forma: "proyecto",
    retrato: RETRATOS_CAMPANA[1],
    escena: ESCENAS_CAMPANA[3],
  },
  {
    area: "Caficultura",
    capacidad: "Mejorar el secado del café",
    situacion: "El café se seca de forma desigual.",
    relato:
      "Separé el café por humedad y ajusté el tiempo de secado de cada lote. El grano quedó más uniforme.",
    forma: "conversacion",
    retrato: RETRATOS_CAMPANA[2],
    escena: ESCENAS_CAMPANA[1],
  },
  {
    area: "Finanzas",
    capacidad: "Ordenar las cuentas",
    situacion: "Vendemos, pero falta efectivo.",
    relato: "Organicé los cobros por fecha y acordé abonos. Así pudimos pagar a los proveedores a tiempo.",
    forma: "mentoria",
    retrato: RETRATOS_CAMPANA[3],
    escena: ESCENAS_CAMPANA[2],
  },
];

// Etiqueta de campaña para cada forma (los identificadores de lib/formas.ts no cambian).
// «Fraccional» se dice «Dirección unos días al mes».
export const ETIQUETA_FORMA: Record<FormaContratar, string> = {
  conversacion: "Una conversación",
  horas: "Por horas",
  proyecto: "Por proyecto",
  mentoria: "Mentoría",
  experiencia: "Taller",
  fraccional: "Dirección unos días al mes",
  medio_tiempo: "Medio tiempo",
};

export type Pregunta = [pregunta: string, respuesta: string];

export const PREGUNTAS_INICIO: Pregunta[] = [
  [
    "¿Necesito una hoja de vida?",
    "No. Puedes empezar con una historia de algo que hiciste. También puedes pedir que una persona del equipo te acompañe.",
  ],
  [
    "¿Quién conoce mi nombre?",
    "En modo reservado, solo las organizaciones verificadas cuya invitación aceptes. Tu edad no se muestra ni se usa para buscar perfiles.",
  ],
  [
    "¿Kánna garantiza trabajo?",
    "No. Las organizaciones pueden invitarte y tú decides si conversas. Nunca te pediremos dinero por una oportunidad.",
  ],
];

// Por dónde empezar una historia (paso 1 del recorrido de talento). No son categorías
// excluyentes: una persona puede mezclar trayectorias y cambiar de tema cuando quiera.
export type TemaHistoria = {
  titulo: string;
  pregunta: string;
  ayuda: string;
  // Historia de ejemplo que se ofrece en este tema (índice de HISTORIAS_EJEMPLO).
  ejemplo: number;
};

export const TEMAS_HISTORIA: TemaHistoria[] = [
  {
    titulo: "Un trabajo o proyecto",
    pregunta: "¿Para qué te buscaba el equipo?",
    ayuda: "Piensa en una decisión que tomaste y qué pasó después.",
    ejemplo: 1,
  },
  {
    titulo: "Un oficio",
    pregunta: "¿Qué te piden porque te queda bien?",
    ayuda: "Puede ser algo que aprendiste haciendo o que enseñaste a otra persona.",
    ejemplo: 0,
  },
  {
    titulo: "Un saber del campo",
    pregunta: "¿Qué le enseñarías a alguien que está empezando?",
    ayuda: "Cuenta qué observas y cómo decides qué hacer.",
    ejemplo: 2,
  },
  {
    titulo: "Algo que aprendí en mi vida",
    pregunta: "¿De qué cosas has estado a cargo?",
    ayuda: "Puede ser una tarea en casa, en tu comunidad o en un negocio familiar.",
    ejemplo: 3,
  },
];
