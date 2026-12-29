import { Cargando } from "@/components/estados/cargando";

export default function CargandoArea() {
  return (
    <div className="mx-auto w-[min(93%,var(--container-web))] max-w-xl py-10">
      <Cargando />
    </div>
  );
}
