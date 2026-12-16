"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Sigma } from "lucide-react";
import { PageHeader } from "@/components/demo/AppShell";
import { KpiStrip, Panel, td, th, trow } from "@/components/demo/Panel";
import { BudgetBar, BudgetLegend } from "@/components/ui/Bars";
import { Select } from "@/components/ui/Field";
import { useDemo } from "@/lib/store";
import { agregar, compraComprometida, resumenProyecto, resumenRubro, rubrosDeProyecto, type Resumen } from "@/lib/calc";
import { cop, fecha, millones, porcentaje } from "@/lib/format";
import { useQueryParam } from "@/lib/useQueryParam";

export default function PresupuestoPage() {
  const { data } = useDemo();
  const qp = useQueryParam("proyecto");
  const [sel, setSel] = useState("");
  useEffect(() => {
    if (qp && data.proyectos.some((p) => p.codigo === qp)) setSel(qp);
  }, [qp, data.proyectos]);

  const proyecto = data.proyectos.find((p) => p.codigo === sel);

  const filas: { clave: string; etiqueta: string; sub?: string; r: Resumen }[] = useMemo(() => {
    if (proyecto) return rubrosDeProyecto(data, proyecto).map((ru) => ({ clave: ru, etiqueta: ru, r: resumenRubro(data, proyecto, ru) }));
    return data.proyectos.map((p) => ({ clave: p.codigo, etiqueta: p.nombre, sub: `${p.codigo} · ${p.estado}`, r: resumenProyecto(data, p) }));
  }, [data, proyecto]);

  const total = agregar(filas.map((f) => f.r));
  const mods = data.proyectos.filter((p) => !proyecto || p.codigo === proyecto.codigo).flatMap((p) => p.modificaciones.map((m) => ({ ...m, proyecto: p.codigo })));
  const compromisos = [
    ...data.compromisos.filter((c) => !proyecto || c.proyecto === proyecto.codigo).map((c) => ({ id: c.id, proyecto: c.proyecto, rubro: c.rubro, descripcion: c.descripcion, valor: c.valor, origen: "Contrato/orden vigente" })),
    ...data.compras.filter((c) => compraComprometida(c) && (!proyecto || c.proyecto === proyecto.codigo)).map((c) => ({ id: c.numero, proyecto: c.proyecto, rubro: c.rubro, descripcion: c.descripcion, valor: c.valor, origen: "Compra aprobada" })),
  ];

  return (
    <>
      <PageHeader
        title="Control presupuestal"
        description="Presupuesto inicial, modificaciones, ejecución y compromisos. El saldo disponible descuenta tanto lo ejecutado como lo comprometido."
        actions={
          <Select value={sel} onChange={(e) => setSel(e.target.value)} aria-label="Filtrar por proyecto" className="w-full sm:w-80">
            <option value="">Todos los proyectos (portafolio)</option>
            {data.proyectos.map((p) => <option key={p.codigo} value={p.codigo}>{p.codigo} · {p.nombre}</option>)}
          </Select>
        }
      />

      <KpiStrip
        cols="lg:grid-cols-4 xl:grid-cols-7"
        items={[
          { label: "Presupuesto inicial", value: millones(total.inicial) },
          { label: "Modificaciones", value: millones(total.adiciones), detail: "Adiciones y reducciones" },
          { label: "Presupuesto actualizado", value: millones(total.actualizado), detail: "Inicial + modificaciones" },
          { label: "Valor ejecutado", value: millones(total.ejecutado), detail: "Costos causados" },
          { label: "Compromisos", value: millones(total.comprometido), detail: "Obligaciones no causadas" },
          { label: "Saldo disponible", value: millones(total.saldo), tone: total.saldo < 0 ? "bad" : "default", detail: "Actualizado − ejecutado − compromisos" },
          { label: "% de ejecución", value: porcentaje(total.pctEjecucion), detail: "Ejecutado / actualizado" },
        ]}
      />

      {total.alertas.length > 0 && (
        <div className="mt-4 flex gap-2 rounded-lg border border-warn/20 bg-warn-bg px-4 py-3 text-sm text-warn" role="alert">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {total.alertas.join(". ")}.
        </div>
      )}

      <Panel
        className="mt-6"
        bodyClass="p-0"
        title={proyecto ? `Detalle por rubro — ${proyecto.codigo}` : "Detalle por proyecto"}
        description={proyecto ? proyecto.nombre : "Selecciona un proyecto para ver su detalle por rubro"}
        actions={<BudgetLegend />}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead className="bg-mist/60">
              <tr>
                <th className={th}>{proyecto ? "Rubro" : "Proyecto"}</th>
                {["Inicial", "Modificaciones", "Actualizado", "Ejecutado", "Comprometido", "Saldo disponible", "% ejec."].map((h) => (
                  <th key={h} className={`${th} text-right`}>{h}</th>
                ))}
                <th className={`${th} w-40`}>Uso</th>
              </tr>
            </thead>
            <tbody>
              {filas.map(({ clave, etiqueta, sub, r }) => (
                <tr key={clave} className={`${trow} ${!proyecto ? "cursor-pointer" : ""}`} onClick={!proyecto ? () => setSel(clave) : undefined}>
                  <td className={td}>
                    {!proyecto ? (
                      <button type="button" className="text-left font-medium text-navy-900 hover:text-teal-600" onClick={(e) => { e.stopPropagation(); setSel(clave); }}>{etiqueta}</button>
                    ) : (
                      <span className="font-medium text-navy-900">{etiqueta}</span>
                    )}
                    {sub && <div className="text-xs text-ink-faint">{sub}</div>}
                    {r.alertas.length > 0 && <div className="mt-0.5 flex items-center gap-1 text-xs font-medium text-bad"><AlertTriangle className="h-3 w-3" aria-hidden="true" />{r.alertas[0]}</div>}
                  </td>
                  <Num v={r.inicial} />
                  <Num v={r.adiciones} signo />
                  <Num v={r.actualizado} strong />
                  <Num v={r.ejecutado} />
                  <Num v={r.comprometido} />
                  <Num v={r.saldo} strong bad={r.saldo < 0} />
                  <td className={`${td} tnum text-right`}>{porcentaje(r.pctEjecucion)}</td>
                  <td className={td}><BudgetBar actualizado={r.actualizado} ejecutado={r.ejecutado} comprometido={r.comprometido} /></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-line-strong bg-mist/60 font-semibold text-navy-900">
                <td className={td}>Total</td>
                <Num v={total.inicial} />
                <Num v={total.adiciones} signo />
                <Num v={total.actualizado} />
                <Num v={total.ejecutado} />
                <Num v={total.comprometido} />
                <Num v={total.saldo} bad={total.saldo < 0} />
                <td className={`${td} tnum text-right`}>{porcentaje(total.pctEjecucion)}</td>
                <td className={td}><BudgetBar actualizado={total.actualizado} ejecutado={total.ejecutado} comprometido={total.comprometido} /></td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="border-t border-line px-5 py-3 text-xs text-ink-faint">Cifras en millones de pesos (COP). Pasa el cursor sobre un valor para ver la cifra exacta.</p>
      </Panel>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Modificaciones presupuestales" description="Adiciones (+) y reducciones (−) aprobadas" bodyClass="p-0">
          <ul className="divide-y divide-line">
            {mods.length === 0 && <li className="px-5 py-6 text-sm text-ink-soft">Sin modificaciones registradas.</li>}
            {mods.map((m) => (
              <li key={m.id} className="px-5 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-navy-900">{m.descripcion}</span>
                  <span className={`tnum shrink-0 font-medium ${m.valor < 0 ? "text-bad" : "text-ok"}`}>{m.valor > 0 ? "+" : ""}{millones(m.valor)}</span>
                </div>
                <div className="text-xs text-ink-faint">{m.proyecto} · {m.rubro} · {fecha(m.fecha)}</div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Composición de los compromisos" description="Obligaciones vigentes que aún no se han causado" bodyClass="p-0">
          <ul className="max-h-96 divide-y divide-line overflow-y-auto">
            {compromisos.length === 0 && <li className="px-5 py-6 text-sm text-ink-soft">Sin compromisos vigentes.</li>}
            {compromisos.map((c) => (
              <li key={c.id} className="px-5 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-navy-900">{c.descripcion}</span>
                  <span className="tnum shrink-0 font-medium text-navy-900" title={cop(c.valor)}>{millones(c.valor, 1)}</span>
                </div>
                <div className="text-xs text-ink-faint">{c.origen} · {c.id} · {c.proyecto} · {c.rubro}</div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={<span className="inline-flex items-center gap-2"><Sigma className="h-4 w-4 text-teal-600" aria-hidden="true" />Reglas de cálculo</span>}>
          <dl className="space-y-4 text-sm">
            <div><dt className="font-medium text-navy-900">Presupuesto actualizado</dt><dd className="text-ink-soft">Presupuesto inicial + modificaciones</dd></div>
            <div><dt className="font-medium text-navy-900">Saldo disponible</dt><dd className="text-ink-soft">Presupuesto actualizado − ejecutado − compromisos</dd></div>
            <div><dt className="font-medium text-navy-900">% de ejecución</dt><dd className="text-ink-soft">Ejecutado ÷ presupuesto actualizado × 100. Si el presupuesto es cero o negativo se muestra “—”.</dd></div>
            <div className="rounded-lg bg-mist p-3 text-xs leading-relaxed text-ink-soft">
              <strong className="text-navy-900">Ejecutado</strong> son costos ya causados (incluye compras en estado Ejecutada).{" "}
              <strong className="text-navy-900">Comprometido</strong> son obligaciones firmadas aún no causadas (incluye compras Aprobadas). Un mismo valor nunca está en ambos.
            </div>
          </dl>
        </Panel>
      </div>
    </>
  );
}

function Num({ v, strong, bad, signo }: { v: number; strong?: boolean; bad?: boolean; signo?: boolean }) {
  return (
    <td className={`${td} tnum text-right ${strong ? "font-medium text-navy-900" : ""} ${bad ? "font-semibold text-bad" : ""}`} title={cop(v)}>
      {signo && v > 0 ? "+" : ""}{millones(v, 1)}
    </td>
  );
}
