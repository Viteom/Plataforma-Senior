"use client";

import { BookOpen, BriefcaseBusiness, EyeOff, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { FormaContratar } from "@/lib/formas";
import { guardarBorrador, leerBorrador } from "@/lib/talento/borrador";
import { HISTORIAS_EJEMPLO } from "@/lib/web/campana";
import { cn } from "@/lib/utils";

import { BTN } from "../botones";

const FORMAS_DESTACADAS: { forma: FormaContratar; titulo: string; texto: string; Icono: typeof MessageCircle }[] = [
  { forma: "conversacion", titulo: "Una conversación", texto: "Orienta a alguien sobre una decisión puntual.", Icono: MessageCircle },
  {
    forma: "proyecto",
    titulo: "Un proyecto",
    texto: "Acompaña al equipo hasta alcanzar un resultado acordado.",
    Icono: BriefcaseBusiness,
  },
  { forma: "experiencia", titulo: "Un taller", texto: "Enseña paso a paso algo que aprendiste haciendo.", Icono: BookOpen },
];
const FONDOS = ["bg-surface", "bg-lila", "bg-menta"];

// Elegir una forma la deja marcada en el borrador de la pestaña y abre el recorrido.
export function FormasDestacadas() {
  const router = useRouter();
  return (
    <ul className="mt-7 grid gap-2.5 dos:grid-cols-3 menu:gap-4">
      {FORMAS_DESTACADAS.map(({ forma, titulo, texto, Icono }, i) => (
        <li key={forma} className={cn("tarjeta-kanna flex flex-col items-start gap-[1.125rem] p-[1.375rem] menu:p-[1.875rem]", FONDOS[i])}>
          <Icono aria-hidden className="size-[2.625rem]" strokeWidth={1.75} />
          <h3 className="titular-campana text-tarjeta">{titulo}</h3>
          <p className="text-xl">{texto}</p>
          <button
            type="button"
            onClick={() => {
              const b = leerBorrador();
              if (!b.formas.includes(forma)) guardarBorrador({ ...b, formas: [...b.formas, forma] });
              router.push("/talento/empezar");
            }}
            className={cn(BTN.blanco, "mt-auto hover:bg-primary hover:text-on-primary")}
          >
            Elegir esta forma
          </button>
        </li>
      ))}
    </ul>
  );
}

// «¿Qué ve una organización?»: compara las dos vistas con una historia ficticia. No cambia permisos.
export function CompararVistas() {
  const [visible, setVisible] = useState(false);
  const h = HISTORIAS_EJEMPLO[0];
  const opcion =
    "inline-flex min-h-action items-center gap-2 rounded-full border-2 px-[1.125rem] text-lg font-bold aria-pressed:border-menta aria-pressed:bg-menta aria-pressed:text-deep border-on-deep/70 text-on-deep";

  return (
    <>
      <div>
        <h2 className="titular-campana text-campana">¿Qué ve una organización?</h2>
        <p className="my-[1.125rem] text-xl">
          Compara las dos vistas con una historia de ejemplo. Esta prueba no cambia tus permisos.
        </p>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Vista del perfil">
          <button type="button" aria-pressed={!visible} onClick={() => setVisible(false)} className={opcion}>
            {!visible && <span aria-hidden>✓</span>}
            Reservado
          </button>
          <button type="button" aria-pressed={visible} onClick={() => setVisible(true)} className={opcion}>
            {visible && <span aria-hidden>✓</span>}
            Al aceptar
          </button>
        </div>
      </div>
      <div aria-live="polite" className="rounded-[1.5625rem] bg-raised p-5 text-text sm:p-7">
        <div className="flex items-center gap-3">
          {visible ? (
            <>
              <Image
                src={h.retrato.src}
                alt=""
                width={160}
                height={160}
                className="size-20 rounded-[1.375rem] object-cover"
              />
              <strong className="text-lg">Elena · Ejemplo ficticio</strong>
            </>
          ) : (
            <>
              <EyeOff aria-hidden className="size-9" />
              <strong className="text-lg">Nombre y foto ocultos</strong>
            </>
          )}
        </div>
        <h3 className="titular-campana mt-[1.125rem] text-tarjeta">Formación en confección</h3>
        <p className="my-2 text-lg">{h.relato}</p>
        <p className="text-lg text-text-muted">
          {visible
            ? "Solo lo vería la organización verificada cuya invitación aceptaste."
            : "Tu edad tampoco aparece ni se usa en la búsqueda."}
        </p>
      </div>
    </>
  );
}
