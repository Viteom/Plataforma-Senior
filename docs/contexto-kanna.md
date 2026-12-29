# Kánna · Contexto

Versión del 27 de diciembre de 2026. Este documento sirve para dar contexto sobre Kánna a una persona del equipo, a un aliado o a una IA. Se puede pegar completo.

> **Cómo leerlo.** Lo que se marca como **hipótesis** todavía no está validado con clientes: precios, tamaños y supuestos de pago. No se debe presentar como un dato.

---

## 1. Qué es Kánna, en una frase

Kánna conecta talento con trayectoria con organizaciones verificadas de Colombia que tienen un reto por resolver. Ese talento son personas de 45 años o más, y también personas del campo y de los oficios. La conexión es por lo que la persona sabe hacer, nunca por su edad.

- **Para el talento:** hace visible lo que sabe hacer, gratis y sin contraseña. Cada persona decide quién ve su nombre.
- **Para las organizaciones:** acceso a experiencia probada para resolver un reto concreto. El punto de partida es el problema, no un cargo.

Kánna es una línea de **Vasees**, que trabaja en longevidad y en economía plateada. La marca se llamó antes «Plataforma Senior».

## 2. El problema

- En Colombia, mucha gente con décadas de experiencia queda por fuera del mercado laboral por su edad, no por lo que sabe. Sus oficios y sus saberes se pierden.
- Las organizaciones, sobre todo las pymes, tienen retos puntuales: un proceso que no sale, una certificación o una crisis de caja. Para eso no necesitan contratar a alguien de tiempo completo, sino a una persona que ya lo haya resuelto antes.
- Hoy no hay un puente confiable entre las dos partes. Las plataformas de empleo se organizan por cargos, filtran por edad y no reconocen los oficios que no tienen título.

## 3. Cómo funciona

**Talento**
1. Entra con un código de 6 números que le llega por SMS o por correo. No necesita contraseña.
2. Cuenta lo que sabe: un reto que resolvió, cómo lo hizo y cómo terminó. Lo puede contar escribiendo, hablando o con alguien del equipo que lo llama.
3. Elige cómo trabajar: por horas, por proyecto, como mentor, en una conversación de una hora o guiando un taller. La tarifa la pone la persona.
4. Una organización verificada se interesa en su perfil y la persona decide si conversa. Su nombre solo aparece si acepta.

**Organización**
1. Entra con un código y da su NIT. Kánna lo verifica. Sin verificación la organización puede explorar, pero no puede invitar a nadie.
2. Cuenta su reto: qué pasa, qué ha intentado y qué necesita.
3. Explora perfiles por capacidades, o pide que el equipo le proponga hasta 5 personas.
4. Invita a conversar y la persona decide. Si la persona acepta, la organización ve su nombre y entre las dos acuerdan la forma de trabajo.

## 4. Principios que no se negocian

1. **La edad nunca se muestra a las organizaciones y nunca entra al matching.** Tampoco la fecha de nacimiento, la foto, el año de graduación ni el estado de pensión. Un test automatizado lo comprueba.
2. **Primero el perfil.** No hay vacantes: hay perfiles, retos y experiencias.
3. **La persona decide su visibilidad.** En modo *reservado* se ven su huella y su oficio, sin nombre ni foto, hasta que las dos partes aceptan. En modo *visible* se ven su nombre, su foto y su historia.
4. **Solo las organizaciones verificadas llegan al talento.** La base de datos lo garantiza, no solo la interfaz.
5. **Siempre hay una salida humana.** El botón de ayuda está en todas las pantallas y una persona del equipo responde.
6. **Nadie le va a pedir dinero al talento.** Ni Kánna ni una organización. Se recuerda en cada oportunidad y en cada SMS.
7. **Accesibilidad WCAG 2.2 AA.** Letra de 18 px o más, botones de 56 px, una acción principal por pantalla y nada comunicado solo con color.
8. **No prometemos contrataciones.** Kánna hace visibles las capacidades de las personas y las conecta con retos.
9. **Un oficio vale lo mismo que una profesión.** Una tejedora, un ebanista, una contadora y un técnico de mantenimiento están al mismo nivel.

## 5. Lenguaje y marca

- **Tono:** español sencillo de Colombia, de *tú*. Cercano y respetuoso, nunca condescendiente.
- **Decimos:** «talento con trayectoria», «reto», «conversar», «oportunidad», «organización».
- **Nunca decimos:** adulto mayor, tercera edad, abuelos, viejos, vacante, aplicar, candidato.
- **Imágenes:** nada edadista, nada de manos arrugadas ni de bastones. Personas trabajando y enseñando.
- **Tipografías:**
  - Atkinson Hyperlegible para toda la interfaz.
  - Bricolage Grotesque e Instrument Serif solo en los titulares de marca.
- **Color:** el maíz es el acento. Se usa poco y nunca como texto sobre crema ni sobre blanco.
- **SMS:** sin tildes («Kanna», «codigo») para no duplicar el costo.

## 6. Verificación de la trayectoria

Esta es la propuesta trabajada para las entrevistas.

1. **Identidad:** se verifica el documento de la persona.
2. **Conversación de 30 minutos** con el equipo, para entender qué retos ha resuelto y cómo.
3. **Dos confirmaciones:**
   - Para los oficios: fotos de trabajos terminados.
   - Para las demás áreas: referencias personales y familiares.
   - **Las referencias negativas están prohibidas:** solo se confirma que algo pasó.
4. **Evidencias:** se muestran solo las verificadas y las que la persona autoriza.

La organización **no ve** la edad, las fechas ni los años de experiencia. Los nombres y teléfonos de las referencias nunca salen del equipo.

## 7. Líneas de producto y modelo de ingresos

El talento no paga nunca. Pagan las organizaciones.

| Línea | Para quién | Precio (hipótesis) |
|---|---|---|
| Retos para pymes | Pymes con un problema concreto (procesos, INVIMA, caja, producción) | ~$250.000 COP por hora + 15 % de comisión |
| Experiencias y talleres | Empresas que quieren que su equipo aprenda de un saber o un oficio | ~$6.000.000 COP por grupo |
| Programa anual | Empresas medianas y grandes con varios retos al año | Por definir |
| Transición a la pensión | Áreas de gestión humana que acompañan a quienes se acercan a su retiro | ~$3.500.000 COP por persona |
| Alianzas | Cajas de compensación, gobierno, fundaciones y cooperación | Sin precio fijo; se co-diseña |

Formas de trabajo que se ofrecen: conversación de una hora, por horas, por proyecto, mentoría, taller, fraccional y otras. En total son siete.

## 8. Producto (estado técnico)

- **Tipo:** una PWA pensada primero para el celular. Web: https://plataforma-senior.vercel.app
- **Stack:**
  - Next.js y TypeScript en Vercel.
  - Supabase para la base de datos Postgres, con RLS en todas las tablas.
  - Twilio para SMS, Resend para correo y Anthropic para el agente.
- **Privacidad en el código:**
  - Las organizaciones leen el talento solo a través de vistas anónimas (`company_talent_view`).
  - Los datos sensibles (`talent_private`) solo los ven el curador y el administrador.
- **Modo demo:** muestra datos de ejemplo marcados como tales. Está apagado en producción.
- **Avance:** por hitos. Ningún hito empieza sin que el anterior se haya probado en un celular real.

## 9. Equipo

- **Mateo Montoya Arboleda:** CEO de Vasees.
- **Melissa Usme Botero:** Directora de longevidad.
- **Johnnatan Vanegas:** CTO.

## 10. Momento actual (diciembre de 2026)

- **Fase 1 del plan de 90 días con Impact Hub:**
  - 15 entrevistas a organizaciones.
  - 2 o 3 compromisos de piloto.
  - 1 piloto en marcha.
- **Herramientas listas:**
  - Una guía de entrevista que evalúa pertinencia, valor, percepción del talento y percepción de la solución.
  - Una hoja de clientes potenciales con su proyección financiera.
  - Un deck de inversión.
  - Un deck del pitch Impacto 2030.
- **Mejoras abiertas en la web:**
  - Mostrar un precio de referencia para las organizaciones.
  - Explicar el programa anual y la transición a la pensión.
  - Hacer que «Conversemos» no lleve directo a iniciar sesión.
  - Llenar el catálogo del campo.
  - Crear una página de quiénes somos y aliados.
  - Explicar qué es «fraccional».
- **Pendiente de definir:** el rango de edad que se comunica. La web y el producto dicen 45 o más; algunos documentos dicen 50 o más.

---

*Nota para quien use este documento: no inventes cifras de mercado, clientes ni testimonios de Kánna. Si un dato no está aquí, pídelo o márcalo como hipótesis.*
