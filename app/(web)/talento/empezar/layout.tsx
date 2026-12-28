import type { Metadata } from "next";

import { ProveedorBorrador } from "@/components/web/recorrido/borrador-contexto";

// Recorrido de talento antes de crear la cuenta: el borrador vive en la pestaña y no se indexa.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function LayoutRecorrido({ children }: { children: React.ReactNode }) {
  return <ProveedorBorrador>{children}</ProveedorBorrador>;
}
