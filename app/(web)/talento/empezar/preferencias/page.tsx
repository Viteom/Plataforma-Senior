import type { Metadata } from "next";

import { PreferenciasTrabajo } from "@/components/web/recorrido/talento";

export const metadata: Metadata = { title: "Cómo participar" };

export default function Preferencias() {
  return <PreferenciasTrabajo />;
}
