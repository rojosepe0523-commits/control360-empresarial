import { demoData } from "@/data/demo-data";
import { evolucionMensual, indicadores, resumenProyecto } from "@/lib/calc";
import { millones, porcentaje, mesCorto } from "@/lib/format";
import { BudgetBar } from "@/components/ui/Bars";

/** Composición visual del dashboard para el sitio comercial, calculada con los mismos datos ficticios de la demo. */
export function DashboardPreview() {
  const ind = indicadores(demoData);
  const mensual = evolucionMensual(demoData);
  const max = Math.max(...mensual.map((m) => m.ejecutado), 1);
  const proyectos = demoData.proyectos.filter((p) => p.estado !== "Finalizado").slice(0, 4);

  return (
    <div className="relative" aria-label="Vista previa ilustrativa del dashboard con datos ficticios" role="img">
      <div className="rounded-2xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(20,43,58,0.35)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">Dashboard gerencial · datos ficticios</span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
          {[
            ["Presupuesto actualizado", millones(ind.portafolio.actualizado)],
            ["Ejecutado", millones(ind.portafolio.ejecutado)],
            ["Ejecución", porcentaje(ind.portafolio.pctEjecucion)],
          ].map(([k, v]) => (
            <div key={k} className="px-4 py-3">
              <div className="text-[11px] text-ink-faint">{k}</div>
              <div className="tnum mt-1 text-sm font-semibold text-navy-900 sm:text-base">{v}</div>
            </div>
          ))}
        </div>
        <div className="grid gap-5 p-4 sm:grid-cols-5">
          <div className="sm:col-span-3">
            <div className="mb-2 text-xs font-medium text-navy-900">Ejecución mensual</div>
            <div className="flex h-28 items-end gap-[3px]">
              {mensual.map((m) => (
                <div key={m.mes} className="flex flex-1 flex-col items-center gap-1">
                  <div className="w-full rounded-t-[3px] bg-serie-ejecutado" style={{ height: `${(m.ejecutado / max) * 96}px` }} />
                  <span className="text-[9px] text-ink-faint">{mesCorto(m.mes).charAt(0).toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3 sm:col-span-2">
            <div className="text-xs font-medium text-navy-900">Uso del presupuesto</div>
            {proyectos.map((p) => {
              const r = resumenProyecto(demoData, p);
              return (
                <div key={p.codigo}>
                  <div className="mb-1 flex justify-between text-[11px]">
                    <span className="truncate text-ink-soft">{p.codigo}</span>
                    <span className="tnum text-navy-900">{porcentaje(r.pctEjecucion, 0)}</span>
                  </div>
                  <BudgetBar actualizado={r.actualizado} ejecutado={r.ejecutado} comprometido={r.comprometido} height="h-1.5" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-14 left-6 hidden rounded-xl border border-line bg-white px-4 py-3 shadow-lg sm:block">
        <div className="text-[11px] text-ink-faint">Compras pendientes de aprobación</div>
        <div className="tnum text-sm font-semibold text-navy-900">
          {ind.comprasPendientes} solicitudes · {millones(ind.valorComprasPendientes)}
        </div>
      </div>
    </div>
  );
}
