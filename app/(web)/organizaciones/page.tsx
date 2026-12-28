import type { Metadata } from "next";
import Link from "next/link";

import { BTN } from "@/components/web/botones";
import { CarruselHistorias } from "@/components/web/campana/carrusel";
import { Portada } from "@/components/web/campana/portada";
import { Banda, Grupo, PreguntasCampana } from "@/components/web/campana/secciones";
import { PREGUNTAS_ORGANIZACION } from "@/lib/web/contenido";

export const metadata: Metadata = {
  title: "Para organizaciones",
  description:
    "Describe lo que necesita resolver tu organización o explora experiencias de personas que ya trabajaron en retos parecidos.",
};

const PASOS: [string, string][] = [
  ["Cuenta qué ocurre", "Explica qué probaron y qué cambio esperan. No hace falta escribir un cargo."],
  ["Revisa capacidades", "Explora por tu cuenta o pide al equipo hasta cinco sugerencias, cada una con el porqué."],
  ["Invita a conversar", "Tras la verificación, la otra persona decide si acepta. Acuerden alcance y tarifa."],
];

const REGLAS: [string, string][] = [
  ["Verificamos tu NIT.", "Solo las organizaciones verificadas pueden invitar a conversar."],
  ["La edad no entra en la búsqueda.", "Buscas por capacidades. Ni la edad ni la foto ordenan los perfiles."],
  ["La persona decide.", "Cada invitación se acepta o no. Su nombre aparece cuando acepta."],
  ["Nadie pide dinero.", "Ninguna organización le cobra a una persona por una oportunidad."],
];

export default function PaginaOrganizaciones() {
  return (
    <>
      <Portada
        titulo="¿Qué necesita resolver tu organización?"
        texto="Describe lo que pasa o explora experiencias de personas que ya han trabajado en retos parecidos."
        acciones={
          <>
            <Link href="/organizaciones/explorar" className={BTN.primario}>
              Explorar ejemplos
            </Link>
            <Link href="/organizaciones/reto" className={BTN.linea}>
              Contar mi reto
            </Link>
          </>
        }
        nota="Verificamos el NIT antes de permitir invitaciones."
        visual={<CarruselHistorias inicio={1} />}
      />

      <Grupo id="como-funciona" titulo="Del reto a la conversación">
        <ol className="mt-7 grid gap-2.5 dos:grid-cols-3 menu:gap-4">
          {PASOS.map(([t, p], i) => (
            <li
              key={t}
              className={`tarjeta-kanna flex flex-col items-start gap-[1.125rem] p-[1.375rem] menu:p-[1.875rem] ${["bg-surface", "bg-lila", "bg-menta"][i]}`}
            >
              <span aria-hidden className="rounded-[0.9375rem] bg-raised px-3.5 py-2 text-lg font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="titular-campana text-tarjeta">{t}</h3>
              <p className="text-xl">{p}</p>
            </li>
          ))}
        </ol>
        <Link href="/entrar?para=empresa" className={`${BTN.fantasma} mt-6`}>
          Ya tengo cuenta: entrar como organización
        </Link>
      </Grupo>

      <Banda>
        <div>
          <h2 className="titular-campana text-campana">¿Prefieres hablar primero?</h2>
          <p className="my-[1.125rem] text-xl">Conversemos antes de crear una cuenta.</p>
          <Link href="/ayuda#llameme" className={BTN.blanco}>
            Solicitar una llamada
          </Link>
        </div>
        <div>
          <h3 className="titular-campana text-tarjeta">Campo y oficios</h3>
          <p className="my-[1.125rem] text-xl">Explora talleres para tu equipo y trabajos por encargo.</p>
          <Link href="/campo" className={BTN.blanco}>
            Ver posibilidades
          </Link>
        </div>
      </Banda>

      <Grupo id="reglas" titulo="Reglas que cuidan a las dos partes">
        <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
          {REGLAS.map(([t, p]) => (
            <li key={t} className="tarjeta-kanna bg-surface p-[1.375rem]">
              <h3 className="text-[1.45rem] leading-tight font-bold">{t}</h3>
              <p className="mt-2 text-lg">{p}</p>
            </li>
          ))}
        </ul>
      </Grupo>

      <Grupo id="preguntas" titulo="Preguntas frecuentes">
        <PreguntasCampana preguntas={PREGUNTAS_ORGANIZACION.map((p) => [p.pregunta, p.respuesta])} />
      </Grupo>
    </>
  );
}
