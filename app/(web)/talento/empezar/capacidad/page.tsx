import type { Metadata } from "next";

import { RevisarCapacidad } from "@/components/web/recorrido/talento";

export const metadata: Metadata = { title: "Lo que sé hacer" };

export default function Capacidad() {
  return <RevisarCapacidad />;
}
