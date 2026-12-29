// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";

import { borrarReto, CLAVE_RETO, guardarReto, leerReto } from "@/lib/empresa/borrador-reto";
import {
  borrarBorrador,
  CLAVE_BORRADOR,
  guardarBorrador,
  leerBorrador,
  MAX_HISTORIA,
  sanear,
  tieneTrabajo,
} from "@/lib/talento/borrador";

afterEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});

describe("borrador de talento antes de entrar (diseño 03)", () => {
  it("vive solo en sessionStorage: nada en localStorage, cookies ni la URL", () => {
    guardarBorrador({ ...leerBorrador(), historia: "Ajusté la tensión del hilo.", capacidad: "Ajustar máquinas" });
    expect(sessionStorage.getItem(CLAVE_BORRADOR)).toContain("Ajusté la tensión");
    expect(localStorage.length).toBe(0);
    expect(document.cookie).not.toContain("Ajust");
    expect(location.href).not.toContain("Ajust");
  });

  it("sanea lo guardado: formas desconocidas fuera, textos recortados, tema válido", () => {
    const b = sanear({
      tema: 9,
      historia: "x".repeat(MAX_HISTORIA + 50),
      formas: ["taller", "experiencia", "experiencia", "<script>"],
      disponibilidad: "Siempre",
      actualizado: 1,
    });
    expect(b.tema).toBeNull();
    expect(b.historia).toHaveLength(MAX_HISTORIA);
    expect(b.formas).toEqual(["experiencia"]);
    expect(b.disponibilidad).toBe("Por acordar");
  });

  it("vence a las 3 horas y se borra", () => {
    guardarBorrador({ ...leerBorrador(), historia: "Una vez me pidieron…" });
    expect(leerBorrador().historia).toBe("Una vez me pidieron…");
    expect(leerBorrador(Date.now() + 4 * 60 * 60 * 1000).historia).toBe("");
    expect(sessionStorage.getItem(CLAVE_BORRADOR)).toBeNull();
  });

  it("borrar deja la pestaña limpia y tieneTrabajo lo refleja", () => {
    guardarBorrador({ ...leerBorrador(), capacidad: "Organizar turnos" });
    expect(tieneTrabajo(leerBorrador())).toBe(true);
    borrarBorrador();
    expect(tieneTrabajo(leerBorrador())).toBe(false);
  });

  it("el borrador no guarda datos de identidad: solo historia, capacidad y preferencias", () => {
    guardarBorrador({ ...leerBorrador(), historia: "Texto", ...({ nombre: "Ana", celular: "3000000000" } as object) });
    const crudo = JSON.parse(sessionStorage.getItem(CLAVE_BORRADOR) ?? "{}") as Record<string, unknown>;
    expect(Object.keys(crudo).sort()).toEqual(
      ["actualizado", "capacidad", "disponibilidad", "formas", "historia", "tarifa", "tema"].sort(),
    );
  });
});

describe("borrador del reto de una organización", () => {
  it("se guarda en la pestaña, vence y se borra al enviar", () => {
    guardarReto({ reto: "Los pedidos salen tarde.", intentado: "", objetivo: "", actualizado: 0 });
    expect(sessionStorage.getItem(CLAVE_RETO)).toContain("pedidos");
    expect(leerReto().reto).toBe("Los pedidos salen tarde.");
    expect(leerReto(Date.now() + 4 * 60 * 60 * 1000).reto).toBe("");
    guardarReto({ reto: "Otro", intentado: "", objetivo: "", actualizado: 0 });
    borrarReto();
    expect(sessionStorage.getItem(CLAVE_RETO)).toBeNull();
  });
});
