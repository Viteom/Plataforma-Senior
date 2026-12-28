import type { Metadata } from "next";
import Link from "next/link";

import { BTN } from "@/components/web/botones";
import { CarruselHistorias } from "@/components/web/campana/carrusel";
import { Portada } from "@/components/web/campana/portada";
import { Banda, Grupo, PreguntasCampana } from "@/components/web/campana/secciones";
import { CompararVistas, FormasDestacadas } from "@/components/web/campana/talento-piezas";
import { formasContratar } from "@/lib/formas";
import { ETIQUETA_FORMA } from "@/lib/web/campana";
import { PREGUNTAS_TALENTO } from "@/lib/web/contenido";

export const metadata: Metadata = {
  title: "Para mí",
  description:
    "Cuenta algo que hayas hecho y elige cómo participar: una conversación, por horas, por proyecto, como mentor o guiando un taller.",
};

// Descripción de campaña para cada forma. Los identificadores (lib/formas.ts) no cambian.
const DESCRIPCION: Record<string, string> = {
  fraccional: "Un cargo de dirección, unos días al mes.",
  experiencia: "Guías un taller para un equipo.",
};

export default function PaginaTalento() {
  return (
    <>
      <Portada
        titulo="Tu experiencia va más allá de un cargo."
        texto="Puedes enseñar lo que sabes, acompañar un proyecto o trabajar unas horas a la semana. Empieza por algo que hayas hecho."
        acciones={
          <>
            <Link href="/talento/empezar" className={BTN.primario}>
              Contar mi historia
            </Link>
            <Link href="/ayuda#llameme" className={BTN.linea}>
              Prefiero que me llamen
            </Link>
          </>
        }
        nota="No necesitas un diploma para empezar. El perfil es gratis."
        visual={<CarruselHistorias inicio={2} />}
      />

      <Grupo id="participar" titulo="¿Cómo te gustaría participar?">
        <FormasDestacadas />
      </Grupo>

      <Banda>
        <CompararVistas />
      </Banda>

      <Grupo
        id="formas"
        titulo="Siete formas de participar"
        texto="Puedes ofrecer una o varias, y cambiarlas cuando quieras. Tú pones tu tarifa."
      >
        <ul className="mt-7 grid gap-2.5 sm:grid-cols-2 menu:grid-cols-3">
          {formasContratar.map((f) => (
            <li key={f.valor} className="tarjeta-kanna bg-surface p-[1.375rem]">
              <h3 className="text-[1.45rem] leading-tight font-bold">{ETIQUETA_FORMA[f.valor]}</h3>
              <p className="mt-2 text-lg">{DESCRIPCION[f.valor] ?? f.descripcion}</p>
            </li>
          ))}
        </ul>
      </Grupo>

      <Grupo id="registro" titulo="Entra como te quede más fácil">
        <ul className="mt-7 grid gap-2.5 dos:grid-cols-3 menu:gap-4">
          {[
            [
              "Desde tu celular",
              "Escribes tu número o tu correo y te llega un código de 6 números. No hay contraseñas que recordar.",
            ],
            ["Por teléfono", "Si prefieres, una persona del equipo te llama y arma tu perfil contigo."],
            [
              "Con alguien en tu territorio",
              "En algunas regiones, un gestor de Kánna te visita y te registra. Después entras con tu celular y el perfil es tuyo.",
            ],
          ].map(([t, p], i) => (
            <li key={t} className={`tarjeta-kanna p-[1.375rem] menu:p-[1.875rem] ${["bg-surface", "bg-lila", "bg-menta"][i]}`}>
              <h3 className="titular-campana text-tarjeta">{t}</h3>
              <p className="mt-3 text-xl">{p}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link href="/talento/empezar" className={BTN.primario}>
            Contar mi historia
          </Link>
          <Link href="/entrar" className={BTN.linea}>
            Ya tengo perfil: entrar
          </Link>
        </div>
      </Grupo>

      <Banda>
        <div>
          <h2 className="titular-campana text-campana">Aprende y emprende</h2>
          <p className="my-[1.125rem] text-xl">
            Cuando entras, encuentras cursos gratuitos de entidades públicas y aliadas, y un diagnóstico corto si tienes o
            quieres un negocio propio.
          </p>
        </div>
        <ul className="flex flex-col gap-3 text-xl">
          <li className="border-b border-on-deep/40 pb-4">
            <strong className="block text-[1.45rem]">Aprende</strong>
            Cursos elegidos para lo que quieres hacer ahora.
          </li>
          <li className="pb-2">
            <strong className="block text-[1.45rem]">Emprende</strong>
            Te dice por dónde empezar con tu negocio.
          </li>
        </ul>
      </Banda>

      <Grupo id="preguntas" titulo="Preguntas frecuentes">
        <PreguntasCampana preguntas={PREGUNTAS_TALENTO.map((p) => [p.pregunta, p.respuesta])} />
      </Grupo>
    </>
  );
}
