"use client";

import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";

import { BTN } from "./botones";

const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_EQUIPO ?? "").replace(/\D/g, "");

// La guía con chat se carga solo cuando alguien la pide: no pesa en las páginas.
const ChatAyuda = dynamic(() => import("@/app/ayuda/chat").then((m) => m.ChatAyuda), {
  loading: () => <p role="status">Abriendo la guía…</p>,
});

const PREGUNTAS: [string, string][] = [
  [
    "¿Tengo que pagar?",
    "Crear tu perfil de talento es gratis. Nadie de Kánna ni de una organización te debe pedir dinero por una oportunidad.",
  ],
  ["¿Necesito hoja de vida?", "No. Puedes empezar con una historia de algo que hiciste, sin adjuntar documentos."],
  [
    "¿No llega el código?",
    "Revisa el número o la carpeta de correo no deseado y espera un minuto antes de pedir otro. Nunca compartas el código con nadie.",
  ],
];

// Contenido del diálogo «Ayuda» de la cabecera. No necesita cuenta. La llamada se pide en el
// formulario real de /ayuda#llameme: aquí no se simula ninguna solicitud.
export function HojaAyuda({ alNavegar }: { alNavegar: () => void }) {
  const [guia, setGuia] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <p className="text-lg">
        Una persona puede ayudarte a contar tu historia, describir el reto de tu organización o resolver una duda. No
        necesitas una cuenta.
      </p>
      <Link href="/ayuda#llameme" onClick={alNavegar} className={`${BTN.primario} self-start`}>
        <Phone aria-hidden className="size-6" />
        Quiero que me llamen
      </Link>

      <p className="flex items-start gap-3 rounded-[1.25rem] bg-menta p-4 text-lg">
        <ShieldCheck aria-hidden className="mt-0.5 size-6 shrink-0" />
        <span>
          <strong>Nadie te va a pedir dinero ni códigos.</strong> Si alguien lo hace, no pagues y avísanos.
        </span>
      </p>

      <div>
        {PREGUNTAS.map(([p, r]) => (
          <details key={p} className="border-b border-linea py-2">
            <summary className="min-h-action py-3 text-xl font-bold">{p}</summary>
            <p className="pb-4 text-lg">{r}</p>
          </details>
        ))}
      </div>

      {guia ? (
        <section aria-label="Guía de ayuda" className="flex flex-col gap-4 rounded-[1.25rem] bg-surface p-4">
          <ChatAyuda />
        </section>
      ) : (
        <button type="button" onClick={() => setGuia(true)} className={`${BTN.linea} self-start`}>
          Escribir mi pregunta
        </button>
      )}

      <div className="flex flex-wrap gap-x-2 gap-y-1">
        {WHATSAPP && (
          <a href={`https://wa.me/${WHATSAPP}`} className={BTN.fantasma}>
            <MessageCircle aria-hidden className="size-5" />
            Escribir por WhatsApp
          </a>
        )}
        <Link href="/ayuda" onClick={alNavegar} className={BTN.fantasma}>
          Ver toda la ayuda
        </Link>
        <Link href="/confianza" onClick={alNavegar} className={BTN.fantasma}>
          Cómo reconocer un fraude
        </Link>
      </div>
    </div>
  );
}
