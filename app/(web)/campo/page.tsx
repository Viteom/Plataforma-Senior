import { BookOpen, Hammer, Tractor } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { TEXTO_TIPO } from "@/components/experiencias/textos";
import { BTN } from "@/components/web/botones";
import { FotoPortada, Portada } from "@/components/web/campana/portada";
import { Banda, Grupo, PasosBanda, PreguntasCampana } from "@/components/web/campana/secciones";
import { listarExperiencias } from "@/lib/datos/experiencias";
import { MODO_DEMO } from "@/lib/demo";
import { pesos } from "@/lib/formas";
import { ESCENAS_CAMPANA } from "@/lib/web/campana";

export const metadata: Metadata = {
  title: "Campo y oficios",
  description:
    "Talleres para equipos y trabajos por encargo con personas del territorio. Kánna los arma con ellas, y nada se publica sin su aprobación.",
};

const ENTRAR = MODO_DEMO ? "/empresa/campo" : "/entrar?para=empresa";

const POSIBILIDADES = [
  {
    Icono: BookOpen,
    titulo: TEXTO_TIPO.experiencia.plural,
    texto: "Una sabedora o un sabedor guía a tu equipo en una práctica de su territorio: el tejido, la cocina, la siembra.",
  },
  {
    Icono: Hammer,
    titulo: TEXTO_TIPO.oficio.plural,
    texto: "Piezas hechas a mano para regalos o para vestir un espacio, restauraciones y trabajos por encargo.",
  },
  {
    Icono: Tractor,
    titulo: "Encuentros en el territorio",
    texto: "Una jornada en una finca o un taller del territorio, cuando quien lo hace lo ofrece.",
  },
];

export default async function PaginaCampo() {
  // Solo lo publicado: nada sale sin la aprobación de quien lo hace.
  const catalogo = (await listarExperiencias()).filter((e) => e.estado === "publicada");

  return (
    <>
      <Portada
        titulo="Hay cosas que se aprenden haciendo."
        texto="Comparte lo que sabes de cultivo, cocina, carpintería o tejido. Puedes hacerlo con ayuda del equipo o por tu cuenta."
        acciones={
          <>
            <Link href="/talento/empezar" className={BTN.primario}>
              Contar lo que hago
            </Link>
            <Link href="/ayuda#llameme" className={BTN.linea}>
              Pedir acompañamiento
            </Link>
          </>
        }
        nota="Tú apruebas la historia antes de publicarla."
        visual={<FotoPortada imagen={ESCENAS_CAMPANA[1]} />}
      />

      <Grupo
        id="organizaciones"
        titulo="Para tu organización"
        texto="Estas son las posibilidades. El equipo confirma la oferta, el lugar y el costo con cada persona."
      >
        <ul className="mt-7 grid gap-2.5 dos:grid-cols-3 menu:gap-4">
          {POSIBILIDADES.map(({ Icono, titulo, texto }, i) => (
            <li
              key={titulo}
              className={`tarjeta-kanna flex flex-col items-start gap-[1.125rem] p-[1.375rem] menu:p-[1.875rem] ${["bg-surface", "bg-lila", "bg-menta"][i]}`}
            >
              <Icono aria-hidden className="size-10" strokeWidth={1.75} />
              <h3 className="titular-campana text-tarjeta">{titulo}</h3>
              <p className="text-xl">{texto}</p>
            </li>
          ))}
        </ul>
      </Grupo>

      <Grupo
        id="catalogo"
        titulo="Lo que puedes pedir hoy"
        texto="El catálogo crece a medida que cada persona aprueba su ficha."
      >
        {catalogo.length === 0 ? (
          // Catálogo vacío: se dice tal cual, sin ofertas de ejemplo que parezcan confirmadas.
          <div className="panel-kanna mt-7 bg-surface p-6 sm:p-10">
            <h3 className="text-2xl font-bold">Todavía no hay fichas publicadas</h3>
            <p className="my-3 max-w-[60ch] text-xl">
              Estamos armando las primeras con las personas del territorio. Cuéntanos qué buscas y te avisamos cuando haya
              una que encaje.
            </p>
            <Link href="/ayuda#llameme" className={BTN.primario}>
              Pedir una llamada
            </Link>
          </div>
        ) : (
          <ul className="mt-7 flex flex-col gap-2.5">
            {catalogo.map((e) => {
              const t = TEXTO_TIPO[e.tipo];
              const datos = [
                e.sabedora_pueblo && `${t.quien}: ${[e.sabedora_nombre, e.sabedora_pueblo].filter(Boolean).join(", ")}`,
                e.duracion && `${t.duracion}: ${e.duracion}`,
                e.grupo_min && e.grupo_max && `${t.grupo}: de ${e.grupo_min} a ${e.grupo_max} ${t.unidad}`,
                e.precio_desde && `Desde ${pesos(e.precio_desde)}`,
              ].filter(Boolean) as string[];
              return (
                <li key={e.id} className="tarjeta-kanna grid gap-5 bg-surface p-6 sm:p-9 menu:grid-cols-12">
                  <div className="flex flex-col gap-3 menu:col-span-5">
                    <span className="w-fit rounded-[0.9375rem] bg-menta px-3.5 py-2 text-lg font-bold">
                      {t.nombre} · Ficha aprobada
                    </span>
                    <h3 className="titular-campana text-tarjeta">{e.nombre}</h3>
                  </div>
                  <div className="flex flex-col gap-4 menu:col-span-6 menu:col-start-7">
                    <p className="text-xl">{e.proposito}</p>
                    {datos.length > 0 && (
                      <ul className="flex flex-col gap-1 text-lg">
                        {datos.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    )}
                    <Link href={MODO_DEMO ? `/empresa/campo/${e.slug}` : ENTRAR} className={`${BTN.linea} w-fit`}>
                      Consultar disponibilidad
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Grupo>

      <Banda>
        <div>
          <h2 className="titular-campana text-campana">Cómo se pide</h2>
          <p className="my-[1.125rem] text-xl">
            Al conversar, indica el municipio, el mes y la cantidad de participantes o piezas. Los traslados se confirman
            antes de acordar el valor.
          </p>
          <Link href={ENTRAR} className={BTN.blanco}>
            Pedir una cotización
          </Link>
        </div>
        <PasosBanda
          pasos={[
            ["Pides una cotización", "Eliges el taller u oficio, cuántas personas o piezas y en qué mes."],
            ["Te enviamos el valor", "El equipo habla con quien lo hace y te manda la cotización."],
            ["Confirmas", "Acordamos la fecha, el lugar o la entrega. Kánna acompaña el proceso."],
            ["Recibes el reporte", "Cuántas personas participaron, cuántas horas y cuánto recibió quien lo hizo."],
          ]}
        />
      </Banda>

      <Grupo id="preguntas" titulo="Preguntas frecuentes">
        <PreguntasCampana
          preguntas={[
            [
              "¿Quién hace los talleres y los oficios?",
              "Personas del territorio con un saber propio: tejedoras, sabedoras, carpinteros. Kánna las acompaña porque muchas no usan tecnología.",
            ],
            ["¿Se publica algo sin su permiso?", "No. Cada taller u oficio se publica solo cuando quien lo hace aprueba su ficha."],
            [
              "¿Cómo sé qué recibe quien lo hace?",
              "En la cotización te contamos qué parte del pago le llega, y el reporte final lo confirma.",
            ],
            [
              "¿Pueden venir a nuestra sede?",
              "Muchos talleres se pueden hacer en tu sede o en el territorio. La ficha de cada uno dice qué formatos tiene.",
            ],
          ]}
        />
      </Grupo>
    </>
  );
}
