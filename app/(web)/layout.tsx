import { CabeceraWeb } from "@/components/web/cabecera";
import { PieWeb } from "@/components/web/pie";

// Web informativa (diseño 03): cabecera de campaña con Ayuda, «Aa» y Menú siempre a la mano, por
// eso aquí no van los botones flotantes de la app. La app (celular primero) sigue en sus grupos.
export default function LayoutWeb({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CabeceraWeb />
      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <PieWeb />
    </>
  );
}
