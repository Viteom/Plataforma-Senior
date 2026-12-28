import type { Metadata } from "next";
import Link from "next/link";

import { BTN } from "@/components/web/botones";
import { FotoPortada, Portada } from "@/components/web/campana/portada";
import { Banda, Grupo, PreguntasCampana } from "@/components/web/campana/secciones";
import { ESCENAS_CAMPANA } from "@/lib/web/campana";
import { PROMESAS } from "@/lib/web/contenido";

export const metadata: Metadata = {
  title: "Confianza y privacidad",
  description: "Tú decides con quién hablar: cómo cuidamos tus datos, cómo reconocer un fraude y por qué tu edad nunca se muestra.",
};

const FRAUDE: [string, string][] = [
  ["Te piden dinero.", "Para un examen, un curso, un uniforme o «asegurar el cupo». Ninguna oportunidad real cuesta."],
  ["Te piden el código.", "El código de 6 números es solo para ti. Nadie de Kánna te lo va a pedir."],
  [
    "Te escriben de afán.",
    "Un número desconocido que te apura a decidir hoy. Las organizaciones de Kánna te escriben desde la plataforma.",
  ],
  ["Si ya entregaste algo.", "Llama a la línea 123 de la Policía, avisa a tu banco y cuéntanos para acompañarte."],
];

export default function PaginaConfianza() {
  return (
    <>
      <Portada
        titulo="Tú decides con quién hablar."
        texto="Antes de aceptar una invitación, revisa el alcance, el pago y la disponibilidad. Así cuidamos tus datos y así reconoces un fraude."
        acciones={
          <>
            <Link href="/ayuda" className={BTN.primario}>
              Avisar algo raro
            </Link>
            <Link href="/privacidad" className={BTN.linea}>
              Leer la política de privacidad
            </Link>
          </>
        }
        nota="Si ya entregaste dinero, llama también a la línea 123."
        visual={<FotoPortada imagen={ESCENAS_CAMPANA[2]} />}
      />

      <Grupo id="promesas" titulo="Hecho para que confíes">
        <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
          {PROMESAS.map((p, i) => (
            <li key={p.titulo} className={`tarjeta-kanna p-[1.375rem] menu:p-[1.875rem] ${["bg-surface", "bg-lila", "bg-menta", "bg-surface"][i % 4]}`}>
              <h3 className="titular-campana text-tarjeta">{p.titulo}</h3>
              <p className="mt-3 text-xl">{p.texto}</p>
            </li>
          ))}
        </ul>
      </Grupo>

      <Banda>
        <div>
          <h2 className="titular-campana text-campana">Cómo reconocer un fraude</h2>
          <p className="my-[1.125rem] text-xl">
            Si pasa alguna de estas cosas, no pagues, no compartas el código y avísanos desde Ayuda.
          </p>
          <Link href="/ayuda" className={BTN.blanco}>
            Avisar al equipo
          </Link>
        </div>
        <ul>
          {FRAUDE.map(([t, p]) => (
            <li key={t} className="border-b border-on-deep/40 py-5">
              <p className="text-[1.45rem] leading-tight font-bold">{t}</p>
              <p className="mt-1 text-lg">{p}</p>
            </li>
          ))}
        </ul>
      </Banda>

      <Grupo id="preguntas" titulo="Lo que más nos preguntan">
        <PreguntasCampana
          preguntas={[
            [
              "¿Quién puede invitarme?",
              "Solo una organización verificada. En modo reservado tu nombre aparece si aceptas conversar.",
            ],
            [
              "¿Se muestra mi edad?",
              "No. Tu edad, tu foto, el año de grado y la pensión no se muestran a la organización ni se usan para buscar capacidades. Un control automático lo revisa cada vez que cambiamos la plataforma. Evita incluir fechas o tu nombre en la historia.",
            ],
            [
              "¿Quién ve mis datos?",
              "Pedimos lo mínimo para conectarte. Tu fecha de nacimiento, tu celular y tu autorización solo los ve el equipo de Kánna, nunca una organización. Las referencias que nos das se quedan con el equipo.",
            ],
            [
              "¿Puedo ver o borrar mis datos?",
              "Sí. Puedes pedirnos ver, corregir o borrar tus datos cuando quieras, desde Ayuda.",
            ],
            [
              "¿Qué hago si me piden dinero?",
              "No envíes dinero ni compartas códigos. Detén la conversación y avísanos desde Ayuda.",
            ],
          ]}
        />
      </Grupo>
    </>
  );
}
