import type { Metadata } from "next";

import { InicioHistoria } from "@/components/web/recorrido/talento";

export const metadata: Metadata = { title: "Contar mi historia" };

export default function Empezar() {
  return <InicioHistoria />;
}
