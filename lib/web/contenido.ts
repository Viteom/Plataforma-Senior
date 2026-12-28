// Textos de la web informativa. Tuteo, nada de edades ni de promesas de contratación.

export type Pregunta = { pregunta: string; respuesta: string };

export const PREGUNTAS_TALENTO: Pregunta[] = [
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "Para el talento, Kánna no cuesta nada. Nadie de Kánna ni de una organización te va a pedir dinero para conectarte con una oportunidad. Si alguien lo hace, no pagues y avísanos.",
  },
  {
    pregunta: "¿Necesito saber de tecnología?",
    respuesta:
      "No. Entras con un código que te llega al celular o al correo, y puedes contar tu historia hablando. Si te enredas, te llamamos y lo hacemos juntos.",
  },
  {
    pregunta: "¿Es solo para profesionales?",
    respuesta:
      "No. Una tejedora, un ebanista, una contadora y un técnico de mantenimiento están al mismo nivel. Contamos lo que sabes hacer, con o sin título.",
  },
  {
    pregunta: "¿Quién ve mi nombre y mi foto?",
    respuesta:
      "Tú decides. En modo reservado, una organización solo ve tu experiencia y tus capacidades. Tu nombre y tu foto aparecen cuando aceptas conversar.",
  },
  {
    pregunta: "¿Las organizaciones ven mi edad?",
    respuesta:
      "No. Tu edad no se muestra a ninguna organización y no se usa para buscar ni ordenar perfiles.",
  },
  {
    pregunta: "¿Cómo sé que una organización es real?",
    respuesta:
      "Revisamos el NIT de cada organización. Solo las verificadas pueden invitarte a conversar. Si algo te parece raro, avísanos desde Ayuda.",
  },
  {
    pregunta: "¿Y si no tengo correo?",
    respuesta:
      "Puedes entrar con tu celular: el código te llega por mensaje de texto. También puedes registrarte con una persona de nuestro equipo en tu territorio.",
  },
  {
    pregunta: "¿Me garantizan un trabajo?",
    respuesta:
      "No prometemos contrataciones. Hacemos visibles tus capacidades para que encuentres oportunidades con sentido para ti, y tú decides cuáles tomar.",
  },
];

export const PREGUNTAS_ORGANIZACION: Pregunta[] = [
  {
    pregunta: "¿Por qué piden el NIT?",
    respuesta:
      "Porque las personas confían en que quien les escribe es real. Hasta verificar el NIT puedes explorar perfiles, pero no invitar a nadie a conversar.",
  },
  {
    pregunta: "¿Por qué no veo nombres ni fotos?",
    respuesta:
      "Cada persona decide su visibilidad. Muchas muestran primero su experiencia y su nombre aparece cuando aceptan tu invitación.",
  },
  {
    pregunta: "¿Puedo filtrar por edad?",
    respuesta:
      "No. Buscas por lo que una persona sabe hacer y por los retos que ha resuelto. La edad no se muestra ni entra en la búsqueda.",
  },
  {
    pregunta: "¿Puedo hablar antes de comprometerme?",
    respuesta:
      "Sí. La forma más sencilla de empezar es una conversación de una hora sobre tu reto. Después deciden juntos si sigue un proyecto.",
  },
  {
    pregunta: "¿Qué pasa si una persona no acepta?",
    respuesta:
      "No pasa nada malo. Te avisamos y puedes invitar a otra persona o pedirle al equipo nuevas propuestas.",
  },
  {
    pregunta: "¿Kánna garantiza el resultado?",
    respuesta:
      "No prometemos respuestas preparadas para todo. Te conectamos con perspectivas y capacidades que pueden aportar a tu reto.",
  },
];

// Promesas de confianza, en el orden en que preocupan.
export const PROMESAS = [
  { titulo: "Nadie te va a pedir dinero.", texto: "Ni Kánna ni una organización. Si alguien lo hace, no pagues y avísanos." },
  { titulo: "Solo organizaciones verificadas.", texto: "Revisamos el NIT antes de que puedan invitarte a conversar." },
  { titulo: "La edad nunca se muestra.", texto: "Ni tu fecha de nacimiento ni tu foto entran en la búsqueda." },
  { titulo: "Siempre hay una persona.", texto: "Si algo no te queda claro, te llamamos." },
];
