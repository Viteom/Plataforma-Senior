import type { Metadata } from "next";

import { FormularioReto } from "@/components/web/recorrido/organizacion";

export const metadata: Metadata = { title: "Contar mi reto", robots: { index: false, follow: true } };

export default function Reto() {
  return <FormularioReto />;
}
