"use client";

import { Wifi, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

// Avisa cuando se cae la conexión y cuando vuelve. Va en el flujo de la página (no tapa el logo ni
// los controles) y lo anuncia el lector de pantalla. Lo escrito sigue en la pantalla: los
// formularios no intentan enviar sin conexión (useAccion).
export function AvisoConexion() {
  const [estado, setEstado] = useState<"en-linea" | "sin-conexion" | "volvio">("en-linea");

  useEffect(() => {
    if (!navigator.onLine) setEstado("sin-conexion");
    let espera: ReturnType<typeof setTimeout> | undefined;
    const caida = () => {
      clearTimeout(espera);
      setEstado("sin-conexion");
    };
    const vuelta = () => {
      setEstado("volvio");
      espera = setTimeout(() => setEstado("en-linea"), 6000);
    };
    window.addEventListener("offline", caida);
    window.addEventListener("online", vuelta);
    return () => {
      clearTimeout(espera);
      window.removeEventListener("offline", caida);
      window.removeEventListener("online", vuelta);
    };
  }, []);

  return (
    <div role="status" aria-live="polite">
      {estado === "sin-conexion" && (
        <p className="flex items-center justify-center gap-2 bg-deep px-4 py-2 text-center text-base font-bold text-on-deep">
          <WifiOff aria-hidden className="size-5 shrink-0" />
          Sin conexión. Lo que escribiste sigue aquí; envíalo cuando vuelva.
        </p>
      )}
      {estado === "volvio" && (
        <p className="flex items-center justify-center gap-2 bg-menta px-4 py-2 text-center text-base font-bold text-text">
          <Wifi aria-hidden className="size-5 shrink-0" />
          Volvió la conexión.
        </p>
      )}
    </div>
  );
}
