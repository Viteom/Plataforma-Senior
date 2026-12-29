// Estado de espera mientras el servidor prepara la pantalla (loading.tsx de cada área).
// Dice en palabras qué pasa (role="status"); los bloques grises solo acompañan y no se mueven si la
// persona pidió menos movimiento.
export function Cargando({ texto = "Cargando tu información…" }: { texto?: string }) {
  return (
    <div className="flex flex-col gap-6 py-4">
      <p role="status" className="text-lg font-bold">
        {texto}
      </p>
      <div aria-hidden className="flex flex-col gap-4">
        <div className="h-9 w-2/3 animate-pulse rounded-md bg-surface-strong" />
        <div className="h-5 w-full animate-pulse rounded-md bg-surface" />
        <div className="h-5 w-5/6 animate-pulse rounded-md bg-surface" />
        <div className="h-36 w-full animate-pulse rounded-lg bg-surface" />
        <div className="h-14 w-full animate-pulse rounded-full bg-surface-strong" />
      </div>
    </div>
  );
}
