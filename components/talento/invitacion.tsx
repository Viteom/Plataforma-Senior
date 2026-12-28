import { Eye, EyeOff, Handshake, MessagesSquare, ShieldCheck } from "lucide-react";

// Qué significa responder una invitación (diseño 03, etapa 5). Sale de las reglas reales de la base:
//   · Reservado: el nombre, la foto y el resumen se revelan solo cuando la conversación se abre
//     (abierta_en). Desde Explorar, «Acepto conversar» la abre; desde un reto, la organización ve
//     primero tu experiencia y decide si la abre.
//   · Visible: la organización ya ve tu nombre, tu foto y tu historia.
//   · Un «no» no revela nada y tu perfil sigue igual.
// Aceptar conversar no es aceptar un trabajo: las condiciones llegan después, en el acuerdo.

type Props = { origen: "exploracion" | "problema"; reservado: boolean };

export function QueSignificaResponder({ origen, reservado }: Props) {
  const alAceptar = !reservado
    ? "Tu perfil es visible: esta organización ya puede ver tu nombre, tu foto y tu historia."
    : origen === "exploracion"
      ? "Al aceptar, esta organización conoce tu nombre y tu foto, y el equipo de Kánna los pone en contacto."
      : "Al aceptar, esta organización ve tu experiencia sin tu nombre. Conoce tu nombre y tu foto solo si decide abrir la conversación.";

  return (
    <section aria-label="Qué significa responder" className="flex flex-col gap-3 rounded-md bg-surface p-4">
      <ol className="flex flex-col gap-3">
        <Paso icono={MessagesSquare} titulo="Ahora decides si quieres conversar">
          Aceptar conversar no te compromete a trabajar.
        </Paso>
        <Paso icono={Handshake} titulo="Después, si quieren seguir, llega un acuerdo">
          Ahí ves qué harías, cuántas horas y cuánto te pagan. Lo aceptas o pides ajustes. Todo trabajo en Kánna es
          pagado.
        </Paso>
      </ol>
      <div className="flex flex-col gap-2 border-t-2 border-border-subtle pt-3">
        <p className="font-bold">Quién ve qué</p>
        <Linea icono={reservado ? EyeOff : Eye}>{alAceptar}</Linea>
        <Linea icono={EyeOff}>
          {reservado
            ? "Si dices que no, la organización no conoce tu nombre y tu perfil sigue igual."
            : "Si dices que no, no le contamos por qué y tu perfil sigue igual."}
        </Linea>
        <Linea icono={ShieldCheck}>
          Tu fecha de nacimiento y tu situación de pensión nunca se comparten con una organización.
        </Linea>
      </div>
    </section>
  );
}

function Paso({ icono: Icono, titulo, children }: { icono: typeof Eye; titulo: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <Icono aria-hidden className="mt-0.5 size-6 shrink-0" />
      <span className="flex flex-col">
        <span className="font-bold">{titulo}</span>
        <span>{children}</span>
      </span>
    </li>
  );
}

function Linea({ icono: Icono, children }: { icono: typeof Eye; children: React.ReactNode }) {
  return (
    <p className="flex gap-3">
      <Icono aria-hidden className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

// Antes de aceptar un acuerdo: esto sí es aceptar condiciones de trabajo.
export function AntesDelAcuerdo() {
  return (
    <p className="flex gap-3 rounded-md border-2 border-border p-4">
      <Handshake aria-hidden className="mt-0.5 size-6 shrink-0" />
      <span>
        <span className="font-bold">Esto sí es aceptar un trabajo.</span> Revisa qué harías, las horas, el pago y la
        fecha de inicio. Si algo no te sirve, pide ajustarlo: el proceso vuelve a la conversación y no se cierra.
      </span>
    </p>
  );
}
