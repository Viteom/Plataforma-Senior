import Image from "next/image";
import Link from "next/link";

import { MODO_DEMO } from "@/lib/demo";

import { ANCHO, BTN } from "./botones";

const COLUMNAS = [
  {
    titulo: "Para mí",
    enlaces: [
      { href: "/talento", texto: "Cómo funciona" },
      { href: "/talento/empezar", texto: "Contar mi historia" },
      { href: "/talento#formas", texto: "Formas de participar" },
      { href: "/entrar", texto: "Entrar" },
    ],
  },
  {
    titulo: "Para organizaciones",
    enlaces: [
      { href: "/organizaciones", texto: "Cómo funciona" },
      { href: "/organizaciones/reto", texto: "Contar mi reto" },
      { href: "/organizaciones/explorar", texto: "Explorar capacidades" },
      { href: "/entrar?para=empresa", texto: "Entrar como organización" },
    ],
  },
  {
    titulo: "Kánna",
    enlaces: [
      { href: "/campo", texto: "Campo y oficios" },
      { href: "/confianza", texto: "Confianza y privacidad" },
      { href: "/privacidad", texto: "Política de privacidad" },
      { href: "/ayuda", texto: "Ayuda" },
    ],
  },
];

const DEMO = [
  { href: "/inicio", texto: "Talento: inicio" },
  { href: "/perfil/nuevo", texto: "Talento: crear perfil" },
  { href: "/empresa/explorar", texto: "Organización" },
  { href: "/equipo", texto: "Equipo de curaduría" },
  { href: "/gestor/registrar", texto: "Gestor territorial" },
  { href: "/demo/mensajes", texto: "Mensajes al celular (diseño)" },
];

const enlace = "inline-flex min-h-tap items-center text-lg underline-offset-4 hover:underline";

// Pie de la web (diseño 03): papel claro, la firma original, enlaces por público, la salida humana
// y la aclaración sobre las imágenes de campaña.
export function PieWeb() {
  return (
    <footer className="mt-14 bg-surface py-10">
      <div className={`${ANCHO} flex flex-col gap-10`}>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Image
            src="/marca/kanna-by-vasees.webp"
            alt="Kánna by Vasees"
            width={2048}
            height={361}
            className="h-auto w-[13.75rem]"
          />
          <div className="flex flex-wrap gap-2">
            <Link href="/ayuda#llameme" className={BTN.primario}>
              Quiero que me llamen
            </Link>
            <Link href="/ayuda" className={BTN.blanco}>
              Pedir ayuda
            </Link>
          </div>
        </div>

        <nav aria-label="Pie de página" className="grid gap-8 sm:grid-cols-3">
          {COLUMNAS.map((c) => (
            <div key={c.titulo} className="flex flex-col gap-1">
              <h2 className="text-xl font-bold">{c.titulo}</h2>
              <ul>
                {c.enlaces.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className={enlace}>
                      {e.texto}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {MODO_DEMO && (
          <nav aria-labelledby="demo" className="flex flex-col gap-2 rounded-[1.25rem] bg-aviso p-5">
            <h2 id="demo" className="text-lg font-bold">
              Demostración: entra a cada área
            </h2>
            <ul className="flex flex-wrap gap-x-6">
              {DEMO.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className={`${enlace} font-bold underline`}>
                    {d.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex flex-col gap-3 text-base text-text-muted">
          <p>Nadie de Kánna ni de una organización te va a pedir dinero por una oportunidad.</p>
          <p className="max-w-[80ch]">
            Los retratos y las escenas de campaña son imágenes ilustrativas: no son perfiles, clientes ni testimonios
            reales.
          </p>
        </div>
      </div>
    </footer>
  );
}
