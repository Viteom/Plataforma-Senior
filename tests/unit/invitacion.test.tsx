import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AntesDelAcuerdo, QueSignificaResponder } from "@/components/talento/invitacion";

// Etapa 5 del diseño 03: la invitación dice qué se revela y cuándo, según las reglas de la base,
// y separa aceptar conversar de aceptar condiciones de trabajo.

const html = (origen: "exploracion" | "problema", reservado: boolean) =>
  renderToStaticMarkup(createElement(QueSignificaResponder, { origen, reservado }));

describe("qué significa responder una invitación", () => {
  it("aceptar conversar no compromete a trabajar, en todos los casos", () => {
    for (const [o, r] of [["exploracion", true], ["problema", true], ["exploracion", false]] as const) {
      expect(html(o, r)).toContain("Aceptar conversar no te compromete a trabajar.");
      expect(html(o, r)).toContain("nunca se comparten");
    }
  });

  it("reservado desde Explorar: aceptar revela nombre y foto a esa organización", () => {
    expect(html("exploracion", true)).toContain("Al aceptar, esta organización conoce tu nombre y tu foto");
  });

  it("reservado desde un reto: aceptar no revela el nombre hasta que la organización abre la conversación", () => {
    const h = html("problema", true);
    expect(h).toContain("ve tu experiencia sin tu nombre");
    expect(h).toContain("solo si decide abrir la conversación");
  });

  it("un «no» preserva el anonimato del perfil reservado", () => {
    expect(html("problema", true)).toContain("la organización no conoce tu nombre");
  });

  it("perfil visible: no promete un anonimato que no existe", () => {
    const h = html("exploracion", false);
    expect(h).toContain("ya puede ver tu nombre");
    expect(h).not.toContain("no conoce tu nombre");
  });

  it("el acuerdo sí es aceptar un trabajo", () => {
    expect(renderToStaticMarkup(createElement(AntesDelAcuerdo))).toContain("Esto sí es aceptar un trabajo.");
  });
});
