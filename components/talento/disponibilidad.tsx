import { CirclePause, CirclePlay } from "lucide-react";
import Link from "next/link";

import { cambiarDisponibilidad } from "@/app/(talento)/mi-perfil/acciones";
import { BotonAccion } from "@/components/ui/boton-accion";

export type EstadoPerfil = "borrador" | "publicado" | "pausado";

// Disponible o en pausa (diseño 03, «Mi espacio»). La única pausa que existe hoy es la del perfil:
// lo oculta en Explorar y detiene las invitaciones nuevas, también las que prepara el equipo. Lo
// que ya llegó y lo que está en curso no se toca. El estado se dice con palabras y con un ícono,
// no solo con color.
export function Disponibilidad({ estado }: { estado: EstadoPerfil }) {
  if (estado === "borrador") {
    return (
      <section aria-labelledby="disponibilidad" className="flex flex-col gap-2 rounded-lg bg-surface p-5">
        <h2 id="disponibilidad" className="text-xl">
          Tu perfil todavía no está publicado
        </h2>
        <p>Ninguna organización lo ve hasta que confirmes tu historia.</p>
        <Link href="/huella" className="inline-flex min-h-tap items-center font-bold underline underline-offset-4">
          Contar mi historia
        </Link>
      </section>
    );
  }
  const enPausa = estado === "pausado";
  const Icono = enPausa ? CirclePause : CirclePlay;
  return (
    <section
      aria-labelledby="disponibilidad"
      className={`flex flex-col gap-3 rounded-lg p-5 ${enPausa ? "border-2 border-border bg-raised" : "bg-menta"}`}
    >
      <p className="inline-flex items-center gap-2 self-start rounded-full bg-raised px-3 py-1 text-base font-bold">
        <Icono aria-hidden className="size-5" />
        {enPausa ? "Invitaciones en pausa" : "Disponible para conversar"}
      </p>
      <h2 id="disponibilidad" className="text-xl">
        {enPausa ? "No te llegan invitaciones nuevas" : "Las organizaciones verificadas pueden invitarte"}
      </h2>
      <ul className="flex list-disc flex-col gap-1 pl-6">
        {enPausa ? (
          <>
            <li>Tu perfil no aparece cuando una organización explora capacidades.</li>
            <li>Lo que ya te llegó y lo que está en curso sigue igual. Puedes responder.</li>
            <li>No borramos nada: tu historia y tu historial siguen aquí.</li>
          </>
        ) : (
          <>
            <li>Si necesitas un tiempo, pausa las invitaciones nuevas.</li>
            <li>Lo que ya tienes en curso no cambia, y vuelves cuando quieras.</li>
          </>
        )}
      </ul>
      <BotonAccion
        key={estado}
        accion={cambiarDisponibilidad}
        campos={{ estado: enPausa ? "publicado" : "pausado" }}
        texto={enPausa ? "Volver a recibir invitaciones" : "Pausar invitaciones nuevas"}
        variant={enPausa ? "primario" : "secundario"}
        ancho="completo"
      />
    </section>
  );
}
