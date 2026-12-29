import type { PGlite } from "@electric-sql/pglite";
import { beforeEach, describe, expect, it } from "vitest";

import { como, crearBase, crearUsuario } from "./base";

// Etapa 5 del diseño 03: pausar el perfil impide invitaciones nuevas, sin borrar lo que ya llegó
// ni el historial. Volver a publicarlo las habilita de nuevo.

type Fila = Record<string, unknown>;
const filas = (tx: { query: PGlite["query"] }, sql: string, params: unknown[] = []) =>
  tx.query<Fila>(sql, params).then((r) => r.rows);

let db: PGlite;
let talento: string, empresaUsuario: string, curador: string;
let perfil: string, empresa: string;

beforeEach(async () => {
  db = await crearBase();
  talento = await crearUsuario(db, "talento");
  empresaUsuario = await crearUsuario(db, "empresa");
  curador = await crearUsuario(db, "curador");
  const [p] = await filas(
    db,
    "insert into talent_profiles (user_id, nombre, oficio, visibilidad, estado) values ($1, 'Persona de prueba', 'Ajustar máquinas', 'reservado', 'publicado') returning id",
    [talento],
  );
  perfil = p.id as string;
  const [c] = await filas(
    db,
    "insert into companies (owner_id, nombre, nit, verificada_en, verificada_fuente) values ($1, 'Organización de prueba', '900123456', now(), 'RUES') returning id",
    [empresaUsuario],
  );
  empresa = c.id as string;
});

const pausar = () => filas(db, "update talent_profiles set estado = 'pausado' where id = $1", [perfil]);

describe("pausa de invitaciones", () => {
  it("la persona puede pausar y reanudar su propio perfil", async () => {
    const r = await como(db, talento, async (tx) => {
      await filas(tx, "update talent_profiles set estado = 'pausado' where id = $1", [perfil]);
      const [a] = await filas(tx, "select estado from talent_profiles where id = $1", [perfil]);
      await filas(tx, "update talent_profiles set estado = 'publicado' where id = $1", [perfil]);
      const [b] = await filas(tx, "select estado from talent_profiles where id = $1", [perfil]);
      return [a.estado, b.estado];
    });
    expect(r).toEqual(["pausado", "publicado"]);
  });

  it("con el perfil en pausa, una organización verificada no puede invitar desde Explorar", async () => {
    await pausar();
    await expect(como(db, empresaUsuario, (tx) => filas(tx, "select pedir_conexion($1)", [perfil]))).rejects.toThrow(
      /perfil no disponible/,
    );
  });

  it("con el perfil en pausa, ni el equipo envía una invitación, ni siquiera una propuesta de antes", async () => {
    // Propuesta elegida antes de la pausa.
    const [c] = await filas(
      db,
      "insert into connections (company_id, talent_id, origen, estado) values ($1, $2, 'exploracion', 'elegida') returning id",
      [empresa, perfil],
    );
    await pausar();
    await expect(filas(db, "update connections set estado = 'enviada_talento' where id = $1", [c.id])).rejects.toThrow(
      /perfil en pausa/,
    );
    await expect(
      como(db, curador, (tx) =>
        filas(
          tx,
          "insert into connections (company_id, talent_id, origen, estado) values ($1, $2, 'exploracion', 'enviada_talento')",
          [empresa, perfil],
        ),
      ),
    ).rejects.toThrow(/perfil en pausa/);
  });

  it("la pausa no borra lo que ya llegó: la invitación previa sigue y se puede responder", async () => {
    const [c] = await filas(
      db,
      "insert into connections (company_id, talent_id, origen, estado) values ($1, $2, 'exploracion', 'enviada_talento') returning id",
      [empresa, perfil],
    );
    await pausar();
    const vistas = await como(db, talento, (tx) => filas(tx, "select id from talent_opportunities_view"));
    expect(vistas.map((v) => v.id)).toContain(c.id);
    await filas(db, "update connections set estado = 'descarta' where id = $1", [c.id]);
    const [sigue] = await filas(db, "select estado from connections where id = $1", [c.id]);
    expect(sigue.estado).toBe("descarta");
  });

  it("al reanudar, las invitaciones nuevas vuelven a llegar", async () => {
    await pausar();
    await filas(db, "update talent_profiles set estado = 'publicado' where id = $1", [perfil]);
    const [nueva] = await como(db, empresaUsuario, (tx) => filas(tx, "select pedir_conexion($1) as id", [perfil]));
    expect(nueva.id).toBeTruthy();
  });
});
