import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BarraEjemplo({ negocio, tipo }: { negocio: string; tipo: string }) {
  return (
    <div className="sticky top-0 z-50 bg-navy-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-xs">
        <Link href="/servicios/diseno-web" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Volver a Control360
        </Link>
        <span className="text-white/60">
          Ejemplo de diseño · {tipo} · <span className="font-semibold text-teal-500">{negocio} es un negocio ficticio</span>
        </span>
      </div>
    </div>
  );
}
