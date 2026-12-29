import type { Metadata } from "next";

import { ExplorarEjemplos } from "@/components/web/recorrido/organizacion";

export const metadata: Metadata = {
  title: "Explora capacidades",
  description: "Mira cómo se ve un perfil reservado en Kánna: se busca por lo que la persona sabe hacer, nunca por su edad.",
};

// En abierto solo hay ejemplos rotulados. Los perfiles reales están en /empresa/explorar, detrás de
// la sesión y de las vistas anónimas autorizadas (company_talent_view).
export default function Explorar() {
  return <ExplorarEjemplos />;
}
