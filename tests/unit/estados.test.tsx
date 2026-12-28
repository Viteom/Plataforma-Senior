// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SIN_CONEXION, useAccion } from "@/components/ui/use-accion";
import { conMotivo } from "@/lib/auth/rutas";

// Etapa 6 del diseño 03: acceso denegado con motivo, sin envíos duplicados y sin enviar sin
// conexión (lo escrito no se pierde).

afterEach(() => {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
});

describe("acceso denegado", () => {
  it("sin sesión pide entrar; en otra área avisa; en las entradas no agrega nada", () => {
    expect(conMotivo("/oportunidades", "/entrar")).toBe("/entrar?motivo=sesion");
    expect(conMotivo("/empresa/explorar", "/inicio")).toBe("/inicio?motivo=sin-permiso");
    expect(conMotivo("/inicio", "/empresa")).toBe("/empresa?motivo=sin-permiso");
    expect(conMotivo("/entrar", "/inicio")).toBe("/inicio");
    expect(conMotivo("/equipo/entrar", "/empresa")).toBe("/empresa");
    expect(conMotivo("/equipo/curaduria", "/equipo/entrar")).toBe("/equipo/entrar");
  });
});

type Estado = { error?: string; aviso?: string };

function montar(accion: (p: Estado, d: FormData) => Promise<Estado>) {
  function Formulario() {
    const { estado, alEnviar, enviar } = useAccion<Estado>(accion, {});
    return createElement(
      "form",
      { action: enviar, onSubmit: alEnviar },
      createElement("input", { name: "texto", defaultValue: "Lo que escribí" }),
      createElement("p", { id: "error" }, estado.error ?? ""),
      createElement("p", { id: "aviso" }, estado.aviso ?? ""),
      createElement("button", { type: "submit" }, "Enviar"),
    );
  }
  const raiz = document.createElement("div");
  document.body.appendChild(raiz);
  act(() => createRoot(raiz).render(createElement(Formulario)));
  const form = raiz.querySelector("form")!;
  const enviarForm = () =>
    act(() => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
  return { raiz, enviarForm };
}

describe("envíos", () => {
  it("dos toques seguidos mandan una sola solicitud", async () => {
    let terminar: (e: Estado) => void = () => {};
    const accion = vi.fn(() => new Promise<Estado>((ok) => (terminar = ok)));
    const { raiz, enviarForm } = montar(accion);
    enviarForm();
    enviarForm();
    expect(accion).toHaveBeenCalledTimes(1);
    await act(async () => terminar({ aviso: "Guardado." }));
    expect(raiz.querySelector("#aviso")?.textContent).toBe("Guardado.");
    // Terminada la primera, se puede volver a enviar.
    enviarForm();
    expect(accion).toHaveBeenCalledTimes(2);
  });

  it("sin conexión no envía, lo dice y deja lo escrito", () => {
    vi.stubGlobal("navigator", { ...navigator, onLine: false });
    const accion = vi.fn(async () => ({}));
    const { raiz, enviarForm } = montar(accion);
    enviarForm();
    expect(accion).not.toHaveBeenCalled();
    expect(raiz.querySelector("#error")?.textContent).toBe(SIN_CONEXION);
    expect((raiz.querySelector("input") as HTMLInputElement).value).toBe("Lo que escribí");
  });
});
