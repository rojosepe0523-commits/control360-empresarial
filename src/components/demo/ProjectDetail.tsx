"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Badge, tonoActividad, tonoCompra, tonoProyecto } from "@/components/ui/Badge";
import { BudgetBar, BudgetLegend, Progress } from "@/components/ui/Bars";
import { useDemo } from "@/lib/store";
import { estaAtrasada, resumenProyecto, resumenRubro, rubrosDeProyecto } from "@/lib/calc";
import { cop, fecha, millones, porcentaje } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";

export function ProjectDetail({ codigo, onClose }: { codigo: string | null; onClose: () => void }) {
  const { data } = useDemo();
  const p = data.proyectos.find((x) => x.codigo === codigo);
  if (!p) return null;
  const r = resumenProyecto(data, p);
  const compras = data.compras.filter((c) => c.proyecto === p.codigo);
  const actividades = data.actividades.filter((a) => a.proyecto === p.codigo);

  return (
    <Modal
      open={!!p}
      onClose={onClose}
      size="xl"
      title={p.nombre}
      subtitle={<span className="inline-flex flex-wrap items-center gap-2">{p.codigo} · {p.ciudad} · {p.tipo} <Badge tono={tonoProyecto(p.estado)}>{p.estado}</Badge></span>}
      footer={
        <Link href={`/demo/presupuesto?proyecto=${p.codigo}`} className={buttonClass("primary", "md")} onClick={onClose}>
          Ver control presupuestal <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
        <div><dt className="text-ink-faint">Responsable</dt><dd className="font-medium text-navy-900">{p.responsable}</dd></div>
        <div><dt className="text-ink-faint">Inicio</dt><dd className="text-navy-900">{fecha(p.fechaInicio)}</dd></div>
        <div><dt className="text-ink-faint">Fin previsto</dt><dd className="text-navy-900">{fecha(p.fechaFin)}</dd></div>
        <div><dt className="text-ink-faint">Avance físico</dt><dd className="pt-1"><Progress value={p.avanceFisico} label="Avance físico" /></dd></div>
      </dl>

      {r.alertas.length > 0 && (
        <div className="mt-5 flex gap-2 rounded-lg bg-warn-bg p-3 text-sm text-warn">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>{r.alertas.join(". ")}.</div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line text-sm sm:grid-cols-3 lg:grid-cols-6">
        {[
          ["Inicial", millones(r.inicial)],
          ["Modificaciones", millones(r.adiciones)],
          ["Actualizado", millones(r.actualizado)],
          ["Ejecutado", millones(r.ejecutado)],
          ["Comprometido", millones(r.comprometido)],
          ["Saldo disponible", millones(r.saldo)],
        ].map(([k, v]) => (
          <div key={k} className="bg-white px-3 py-2.5">
            <div className="text-xs text-ink-faint">{k}</div>
            <div className={`tnum font-semibold ${k === "Saldo disponible" && r.saldo < 0 ? "text-bad" : "text-navy-900"}`}>{v}</div>
          </div>
        ))}
      </div>

      <h3 className="mt-7 text-sm font-semibold text-navy-900">Presupuesto por rubro</h3>
      <div className="mt-1 mb-3"><BudgetLegend /></div>
      <div className="space-y-3">
        {rubrosDeProyecto(data, p).map((ru) => {
          const x = resumenRubro(data, p, ru);
          return (
            <div key={ru} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 sm:grid-cols-[180px_1fr_120px]">
              <span className="text-sm text-navy-900">{ru}</span>
              <span className={`tnum text-right text-xs sm:order-3 ${x.saldo < 0 ? "font-semibold text-bad" : "text-ink-soft"}`} title={cop(x.saldo)}>
                Saldo {millones(x.saldo)}
              </span>
              <div className="col-span-2 sm:col-span-1"><BudgetBar actualizado={x.actualizado} ejecutado={x.ejecutado} comprometido={x.comprometido} /></div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-ink-faint">Ejecución financiera: {porcentaje(r.pctEjecucion)} · Ejecutado + comprometido: {porcentaje(r.pctComprometidoTotal)}</p>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-navy-900">Solicitudes de compra ({compras.length})</h3>
          <ul className="mt-2 divide-y divide-line rounded-lg border border-line text-sm">
            {compras.length === 0 && <li className="px-3 py-3 text-ink-soft">Sin solicitudes registradas.</li>}
            {compras.map((c) => (
              <li key={c.numero} className="flex items-center justify-between gap-3 px-3 py-2">
                <span className="min-w-0"><span className="block truncate text-navy-900">{c.descripcion}</span><span className="text-xs text-ink-faint">{c.numero} · {millones(c.valor, 1)}</span></span>
                <Badge tono={tonoCompra(c.estado)}>{c.estado}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-navy-900">Actividades ({actividades.length})</h3>
          <ul className="mt-2 divide-y divide-line rounded-lg border border-line text-sm">
            {actividades.length === 0 && <li className="px-3 py-3 text-ink-soft">Sin actividades registradas.</li>}
            {actividades.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 px-3 py-2">
                <span className="min-w-0">
                  <span className="block truncate text-navy-900">{a.titulo}</span>
                  <span className={`text-xs ${estaAtrasada(a.vencimiento, a.estado, data.fechaCorte) ? "font-medium text-bad" : "text-ink-faint"}`}>
                    Vence {fecha(a.vencimiento)}{estaAtrasada(a.vencimiento, a.estado, data.fechaCorte) ? " · atrasada" : ""}
                  </span>
                </span>
                <Badge tono={tonoActividad(a.estado)}>{a.estado}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
