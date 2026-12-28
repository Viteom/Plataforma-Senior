import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BTN } from "@/components/web/botones";
import { CarruselHistorias } from "@/components/web/campana/carrusel";
import { HistoriasEjemplo } from "@/components/web/campana/historias";
import { Portada } from "@/components/web/campana/portada";
import { Banda, Grupo, PasosBanda, PreguntasCampana } from "@/components/web/campana/secciones";
import { PREGUNTAS_INICIO } from "@/lib/web/campana";

// Inicio (diseño de producto 03, diciembre de 2026): bienvenida con retratos de campaña, historias
// de ejemplo, cómo funciona en una banda y las preguntas de antes de empezar.
export default function Inicio() {
  return (
    <>
      <Portada
        titulo="¿Qué quieres hacer con todo lo que sabes?"
        texto="Trabaja por proyecto, enseña tu oficio o acompaña a un equipo. En Kánna te conectamos con organizaciones que necesitan tu experiencia."
        acciones={
          <>
            <Link href="/talento/empezar" className={BTN.primario}>
              Compartir lo que sé
              <ArrowRight aria-hidden className="size-6" />
            </Link>
            <Link href="/organizaciones" className={BTN.linea}>
              Busco talento
            </Link>
          </>
        }
        nota="Crear tu perfil es gratis. Tú decides con quién hablar."
        visual={<CarruselHistorias />}
      />

      <Grupo
        id="te-buscan"
        titulo="¿Para qué te buscan siempre a ti?"
        texto="Piensa en algo que te piden porque te sale bien. Mira cómo podría convertirse en una oportunidad."
      >
        <HistoriasEjemplo />
        <p className="mt-5 text-lg text-text-muted">
          Retratos e historias de ejemplo. Un oficio y una profesión tienen el mismo lugar en Kánna.
        </p>
      </Grupo>

      <Banda>
        <div>
          <h2 className="titular-campana text-campana">Todo lo que sabes también tiene futuro.</h2>
          <p className="my-[1.125rem] text-xl">
            En Colombia, Kánna reúne a personas de 45 años en adelante y a quienes trabajan en el campo y los oficios.
          </p>
          <Link href="/talento" className={BTN.blanco}>
            Conocer mis opciones
          </Link>
        </div>
        <PasosBanda
          pasos={[
            ["Empieza con una historia", "Recuerda algo que hiciste, enseñaste o ayudaste a mejorar."],
            ["Elige cómo participar", "Tú defines la modalidad, la disponibilidad y la tarifa."],
            ["Decide si conversas", "Solo organizaciones verificadas pueden invitarte."],
          ]}
        />
      </Banda>

      <Grupo id="antes" titulo="Antes de empezar">
        <PreguntasCampana preguntas={PREGUNTAS_INICIO} />
        <Link href="/ayuda#llameme" className={`${BTN.fantasma} mt-6`}>
          Hablar con el equipo
        </Link>
      </Grupo>
    </>
  );
}
