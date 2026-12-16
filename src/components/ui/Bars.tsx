import { porcentaje } from "@/lib/format";

/** Barra de progreso simple (avance físico). */
export function Progress({ value, label }: { value: number | null; label?: string }) {
  const v = value === null ? 0 : Math.max(0, Math.min(100, value));
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-1.5 w-full min-w-16 overflow-hidden rounded-full bg-mist"
        role="progressbar"
        aria-valuenow={Math.round(v)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="h-full rounded-full bg-navy-700" style={{ width: `${v}%` }} />
      </div>
      <span className="tnum w-11 shrink-0 text-right text-xs text-ink-soft">{porcentaje(value, 0)}</span>
    </div>
  );
}

/**
 * Barra apilada de uso del presupuesto: ejecutado | comprometido | disponible.
 * Si hay sobrecompromiso se muestra el exceso con borde rojo.
 */
export function BudgetBar({ actualizado, ejecutado, comprometido, height = "h-2" }: { actualizado: number; ejecutado: number; comprometido: number; height?: string }) {
  const total = Math.max(actualizado, ejecutado + comprometido, 1);
  const e = (Math.max(0, ejecutado) / total) * 100;
  const c = (Math.max(0, comprometido) / total) * 100;
  const excede = ejecutado + comprometido > actualizado;
  return (
    <div
      className={`flex ${height} w-full gap-[2px] overflow-hidden rounded-full bg-serie-disponible ${excede ? "ring-2 ring-bad ring-offset-1" : ""}`}
      role="img"
      aria-label={`Ejecutado ${porcentaje((ejecutado / (actualizado || 1)) * 100)}, comprometido ${porcentaje((comprometido / (actualizado || 1)) * 100)}`}
    >
      <div className="h-full bg-serie-ejecutado" style={{ width: `${e}%` }} />
      <div className="h-full bg-serie-comprometido" style={{ width: `${c}%` }} />
    </div>
  );
}

export function BudgetLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-soft">
      <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-serie-ejecutado" />Ejecutado</span>
      <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-serie-comprometido" />Comprometido</span>
      <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-serie-disponible" />Disponible</span>
    </div>
  );
}
