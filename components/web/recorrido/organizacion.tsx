"use client";

import { ArrowRight, BadgeCheck, EyeOff, KeyRound, MessagesSquare, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { borrarReto, guardarReto, leerReto, MAX_DETALLE, MAX_RETO, retoVacio, type BorradorReto } from "@/lib/empresa/borrador-reto";
import { ETIQUETA_FORMA, HISTORIAS_EJEMPLO } from "@/lib/web/campana";
import { cn } from "@/lib/utils";

import { BTN } from "../botones";
import { Dialogo } from "../dialogo";
import { CAMPO, CHIP, Mensaje, Paso, SIN_ENVIO } from "./paso";

const ENTRAR_EMPRESA = "/entrar?para=empresa";

// Borrador del reto en la pestaña: se lee al montar y se guarda con cada cambio.
function useReto() {
  const [r, setR] = useState<BorradorReto>(retoVacio);
  const [listo, setListo] = useState(false);
  useEffect(() => {
    setR(leerReto());
    setListo(true);
  }, []);
  const actualizar = useCallback((parcial: Partial<BorradorReto>) => {
    setR((x) => {
      const nuevo = { ...x, ...parcial };
      guardarReto(nuevo);
      return nuevo;
    });
  }, []);
  return { r, listo, actualizar };
}

// ── Paso 1: contar el reto ──
export function FormularioReto() {
  const { r, listo, actualizar } = useReto();
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    if (!listo || !(r.reto.trim() || r.intentado.trim() || r.objetivo.trim())) return;
    const avisar = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [r, listo]);

  function continuar(e: React.FormEvent) {
    e.preventDefault();
    if (!r.reto.trim()) {
      setError("Describe el problema en una frase.");
      document.getElementById("reto")?.focus();
      return;
    }
    router.push("/organizaciones/reto/revisar");
  }

  return (
    <Paso
      paso={1}
      total={2}
      titulo="Cuéntanos qué está pasando"
      texto="Puedes describir el problema sin saber qué perfil necesitas."
      volver={{ href: "/organizaciones" }}
    >
      <form action={SIN_ENVIO} onSubmit={continuar} noValidate>
        <label htmlFor="reto" className="mt-2 block text-lg font-bold">
          ¿Qué ocurre?
        </label>
        <textarea
          id="reto"
          rows={4}
          maxLength={MAX_RETO}
          disabled={!listo}
          value={r.reto}
          onChange={(e) => {
            actualizar({ reto: e.target.value });
            if (error) setError("");
          }}
          placeholder="Ej. Los pedidos se entregan tarde."
          aria-invalid={error ? true : undefined}
          aria-describedby="error-reto"
          className={cn(CAMPO, "resize-y")}
        />
        <p id="error-reto" role="alert" className="font-bold text-danger empty:hidden">
          {error}
        </p>
        <label htmlFor="intentado" className="mt-4 block text-lg font-bold">
          ¿Qué han intentado? (opcional)
        </label>
        <input
          id="intentado"
          type="text"
          maxLength={MAX_DETALLE}
          disabled={!listo}
          value={r.intentado}
          onChange={(e) => actualizar({ intentado: e.target.value })}
          className={CAMPO}
        />
        <label htmlFor="objetivo" className="mt-4 block text-lg font-bold">
          ¿Qué les gustaría conseguir? (opcional)
        </label>
        <input
          id="objetivo"
          type="text"
          maxLength={MAX_DETALLE}
          disabled={!listo}
          value={r.objetivo}
          onChange={(e) => actualizar({ objetivo: e.target.value })}
          className={CAMPO}
        />
        <p className="mt-2 text-lg">
          No incluyas información confidencial ni datos de personas. Esto se queda en esta pestaña hasta que entres y lo
          envíes.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button type="submit" className={BTN.primario}>
            Revisar mi reto
          </button>
          <Link href="/ayuda#llameme" className={BTN.linea}>
            Hablar con alguien
          </Link>
        </div>
      </form>
    </Paso>
  );
}

// ── Paso 2: revisar el reto ──
export function RevisarReto({ conSesion }: { conSesion: boolean }) {
  const { r, listo } = useReto();
  const router = useRouter();
  const falta = listo && !r.reto.trim();

  useEffect(() => {
    if (falta) router.replace("/organizaciones/reto");
  }, [falta, router]);

  const partes: [string, string][] = [
    ["Situación", r.reto],
    ["Intentos", r.intentado],
    ["Objetivo", r.objetivo],
  ];

  return (
    <Paso
      paso={2}
      total={2}
      titulo="¿Es este el reto?"
      texto="Revisa tu texto antes de decidir cómo avanzar."
      volver={{ href: "/organizaciones/reto", texto: "Editar" }}
    >
      {listo && !falta && (
        <>
          <dl className="rounded-[1.5625rem] bg-raised p-4 sm:p-[1.375rem]">
            {partes
              .filter(([, x]) => x.trim())
              .map(([t, x]) => (
                <div key={t} className="py-1">
                  <dt className="text-lg font-bold">{t}</dt>
                  <dd className="text-lg whitespace-pre-wrap [overflow-wrap:anywhere]">{x}</dd>
                </div>
              ))}
          </dl>
          <p className="my-4 text-xl">
            Cuando entres y verifiquemos tu organización, el equipo puede proponerte hasta cinco personas y explicar qué
            aportaría cada una. Mientras tanto, puedes explorar ejemplos.
          </p>
          <Mensaje>
            Para enviar el reto necesitas entrar como organización con un código. Tu texto te espera en esta pestaña y
            aparece escrito en el formulario.
          </Mensaje>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href={conSesion ? "/empresa/problema/nuevo" : ENTRAR_EMPRESA} className={BTN.primario}>
              {conSesion ? "Seguir para enviar" : "Entrar para enviar"}
              <ArrowRight aria-hidden className="size-6" />
            </Link>
            <Link href="/organizaciones/explorar" className={BTN.linea}>
              Explorar capacidades
            </Link>
            <Link href="/ayuda#llameme" className={BTN.fantasma}>
              Pedir acompañamiento
            </Link>
          </div>
          <button
            type="button"
            onClick={() => {
              borrarReto();
              router.push("/organizaciones");
            }}
            className={cn(BTN.fantasma, "mt-2")}
          >
            Borrar este borrador
          </button>
        </>
      )}
    </Paso>
  );
}

// Quita tildes y mayúsculas: «cafe» encuentra «café».
const normal = (x: string) =>
  x
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

// ── Explorar: ejemplos rotulados, sin datos de personas reales ──
export function ExplorarEjemplos() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [detalle, setDetalle] = useState<number | null>(null);
  const [verificar, setVerificar] = useState(false);
  const cerrarDetalle = useCallback(() => setDetalle(null), []);
  const cerrarVerificar = useCallback(() => setVerificar(false), []);

  const lista = useMemo(() => {
    const buscado = normal(q.trim());
    return HISTORIAS_EJEMPLO.map((h, i) => ({ h, i })).filter(
      ({ h }) =>
        (!area || area === h.area) &&
        normal([h.area, h.capacidad, h.situacion, h.relato, ETIQUETA_FORMA[h.forma]].join(" ")).includes(buscado),
    );
  }, [q, area]);

  const h = detalle === null ? null : HISTORIAS_EJEMPLO[detalle];

  return (
    <>
      <div className="mx-auto w-[min(93%,var(--container-web))] pt-1.5 dos:pt-3.5">
        <div className="panel-kanna fondo-luz p-7 sm:p-[3.125rem]">
          <h1 className="titular-campana max-w-[20ch] text-portada">Explora capacidades</h1>
          <p className="my-5 max-w-[60ch] text-xl">
            Perfiles de ejemplo, reservados y ficticios. Buscamos por lo que la persona sabe hacer. Para invitar a alguien
            real, primero verificamos tu organización.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/organizaciones/reto" className={BTN.linea}>
              Prefiero contar mi reto
            </Link>
            <Link href="/empresa/explorar" className={BTN.fantasma}>
              Ya entré: ver perfiles reales
            </Link>
          </div>
        </div>
      </div>

      <section aria-labelledby="buscar-titulo" className="mx-auto w-[min(93%,var(--container-web))] py-10 dos:py-16">
        <h2 id="buscar-titulo" className="sr-only">
          Buscar en los ejemplos
        </h2>
        <label htmlFor="q" className="block text-lg font-bold">
          Busca un oficio o una tarea
        </label>
        <div className="relative">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-6 -translate-y-1/2" />
          <input
            id="q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ej. café, turnos, cobros"
            className={cn(CAMPO, "pl-12")}
          />
        </div>
        <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
          {["", ...HISTORIAS_EJEMPLO.map((x) => x.area)].map((a) => (
            <button key={a || "todas"} type="button" aria-pressed={area === a} onClick={() => setArea(a)} className={CHIP}>
              {a || "Todas"}
            </button>
          ))}
        </div>

        <p role="status" className="text-lg font-bold">
          {lista.length} {lista.length === 1 ? "perfil de ejemplo" : "perfiles de ejemplo"}
        </p>

        {lista.length ? (
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 menu:grid-cols-3 menu:gap-4">
            {lista.map(({ h: e, i }, n) => (
              <li
                key={e.area}
                className={cn(
                  "tarjeta-kanna flex flex-col items-start gap-3 p-[1.375rem]",
                  ["bg-surface", "bg-lila", "bg-menta"][n % 3],
                )}
              >
                <span className="inline-flex items-center gap-2 rounded-[0.9375rem] bg-raised px-3.5 py-2 text-lg font-bold">
                  <EyeOff aria-hidden className="size-5" />
                  {e.area}
                </span>
                <h3 className="titular-campana text-tarjeta">{e.capacidad}</h3>
                <p className="text-lg">{e.relato}</p>
                <p className="font-bold">{ETIQUETA_FORMA[e.forma]}</p>
                <button
                  type="button"
                  onClick={() => setDetalle(i)}
                  className={cn(BTN.blanco, "mt-auto hover:bg-primary hover:text-on-primary")}
                >
                  Ver experiencia
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="panel-kanna mt-5 bg-surface p-6 sm:p-10">
            <h3 className="text-2xl font-bold">Prueba otra palabra</h3>
            <p className="my-3 text-lg">Busca una tarea, como «turnos» o «café», o quita los filtros.</p>
            <button
              type="button"
              onClick={() => {
                setQ("");
                setArea("");
                document.getElementById("q")?.focus();
              }}
              className={BTN.primario}
            >
              Quitar filtros
            </button>
          </div>
        )}
        <p className="mt-5 text-lg text-text-muted">
          Ejemplos ficticios para mostrar cómo se ve un perfil reservado. No corresponden a personas reales.
        </p>
      </section>

      <Dialogo abierto={h !== null} onCerrar={cerrarDetalle} titulo={h?.capacidad ?? ""}>
        {h && (
          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-[0.9375rem] bg-lila px-3.5 py-2 text-lg font-bold">
              Ejemplo · {ETIQUETA_FORMA[h.forma]}
            </span>
            <p className="text-lg">{h.situacion}</p>
            <p className="text-lg">{h.relato}</p>
            <Mensaje>Perfil reservado. Para invitar a conversar, primero verificamos el NIT de tu organización.</Mensaje>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDetalle(null);
                  setVerificar(true);
                }}
                className={BTN.primario}
              >
                Ver cómo verificarme
              </button>
              <button type="button" onClick={cerrarDetalle} className={BTN.linea}>
                Volver a perfiles
              </button>
            </div>
          </div>
        )}
      </Dialogo>

      <Dialogo abierto={verificar} onCerrar={cerrarVerificar} titulo="Verifica tu organización">
        <PuertaVerificacion />
      </Dialogo>
    </>
  );
}

// Lo que pasa antes de poder invitar. La verificación real ocurre en el servidor
// (companies.verificada); aquí solo se explica y se lleva a entrar.
export function PuertaVerificacion() {
  const pasos = [
    { Icono: KeyRound, t: "Entra con un código", p: "Como organización, con tu correo o celular. Sin contraseña." },
    { Icono: BadgeCheck, t: "Registra el NIT", p: "El equipo lo revisa. Mientras tanto puedes explorar, pero no invitar." },
    {
      Icono: MessagesSquare,
      t: "Invita a conversar",
      p: "La persona decide si acepta. Su nombre aparece solo si acepta.",
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-3">
        {pasos.map(({ Icono, t, p }) => (
          <li key={t} className="flex items-start gap-3">
            <Icono aria-hidden className="mt-0.5 size-7 shrink-0" />
            <div>
              <p className="text-xl font-bold">{t}</p>
              <p className="text-lg">{p}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href={ENTRAR_EMPRESA} className={cn(BTN.primario, "self-start")}>
        Entrar como organización
      </Link>
    </div>
  );
}
