"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/demo/AppShell";
import { KpiStrip, Panel } from "@/components/demo/Panel";
import { AprobadoVsEjecutadoChart, EjecucionPorProyectoChart, EstadoProyectosChart, EvolucionMensualChart } from "@/components/demo/Charts";
import { ProjectDetail } from "@/components/demo/ProjectDetail";
import { Badge, tonoPrioridad } from "@/components/ui/Badge";
import { useDemo } from "@/lib/store";
import { esActivo, estaAtrasada, evolucionMensual, indicadores, resumenProyecto, resumenRubro, rubrosDeProyecto } from "@/lib/calc";
import { cop, fecha, millones, porcentaje } from "@/lib/format";
import { ESTADOS_PROYECTO } from "@/lib/types";

export default function DashboardPage() {
  const { data } = useDemo();
  const [detalle, setDetalle] = useState<string | null>(null);
  const ind = indicadores(data);
  const pf = ind.portafolio;

  const porProyecto = useMemo(
    () => data.proyectos.map((p) => ({ p, r: resumenProyecto(data, p) })),
    [data],
  );

  const alertas = useMemo(() => {
    const out: { codigo: string; texto: string }[] = [];
    for (const { p, r } of porProyecto) {
      for (const ru of rubrosDeProyecto(data, p)) {
        const x = resumenRubro(data, p, ru);
        if (x.saldo < 0) out.push({ codigo: p.codigo, texto: `${ru}: ejecutado + comprometido supera el presupuesto en ${millones(-x.saldo, 1)}` });
      }
      if (esActivo(p) && r.pctEjecucion !== null && r.pctEjecucion - p.avanceFisico > 10)
        out.push({ codigo: p.codigo, texto: `Ejecución financiera (${porcentaje(r.pctEjecucion, 0)}) supera el avance físico (${p.avanceFisico} %) en más de 10 puntos` });
    }
    return out;
  }, [data, porProyecto]);

  const atrasadas = data.actividades
    .filter((a) => estaAtrasada(a.vencimiento, a.estado, data.fechaCorte))
    .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));

  const estados = ESTADOS_PROYECTO.map((e) => ({ estado: e, cantidad: data.proyectos.filter((p) => p.estado === e).length })).filter((x) => x.cantidad > 0);

  return (
    <>
      <PageHeader
        title="Dashboard gerencial"
        description={<>Portafolio de {data.empresa} al {fecha(data.fechaCorte)}. Todos los indicadores se calculan a partir de los registros de proyectos, ejecuciones, compromisos y compras.</>}
      />

      <KpiStrip
        items={[
          { label: "Proyectos activos", value: ind.proyectosActivos, detail: `de ${ind.totalProyectos} en el portafolio` },
          { label: "Presupuesto total aprobado", value: millones(pf.actualizado), detail: "Inicial + modificaciones" },
          { label: "Presupuesto ejecutado", value: millones(pf.ejecutado), detail: `Comprometido: ${millones(pf.comprometido)}` },
          { label: "Saldo presupuestal", value: millones(pf.saldo), detail: "Aprobado − ejecutado − comprometido", tone: pf.saldo < 0 ? "bad" : "default" },
          { label: "Porcentaje de ejecución", value: porcentaje(pf.pctEjecucion), detail: "Ejecutado / aprobado" },
          { label: "Compras pendientes", value: ind.comprasPendientes, detail: `${millones(ind.valorComprasPendientes)} por aprobar`, tone: ind.comprasPendientes > 0 ? "warn" : "default" },
          { label: "Actividades atrasadas", value: ind.actividadesAtrasadas, detail: `de ${ind.actividadesAbiertas} abiertas`, tone: ind.actividadesAtrasadas > 0 ? "bad" : "default" },
          { label: "Comprometido + ejecutado", value: porcentaje(pf.pctComprometidoTotal), detail: "Uso total del presupuesto" },
        ]}
      />

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel className="xl:col-span-2" title="Presupuesto aprobado vs. ejecutado" description="Por proyecto, en pesos colombianos (COP)">
          <AprobadoVsEjecutadoChart data={porProyecto.map(({ p, r }) => ({ codigo: p.codigo, nombre: p.nombre, aprobado: r.actualizado, ejecutado: r.ejecutado }))} />
        </Panel>
        <Panel title="Estado de los proyectos" description="Distribución del portafolio">
          <EstadoProyectosChart data={estados} />
        </Panel>
        <Panel className="xl:col-span-2" title="Evolución mensual de la ejecución" description={`Año ${data.fechaCorte.slice(0, 4)}, hasta la fecha de corte`}>
          <EvolucionMensualChart data={evolucionMensual(data)} presupuesto={pf.actualizado} />
        </Panel>
        <Panel title="Ejecución por proyecto" description="Ejecución financiera frente al avance físico reportado">
          <EjecucionPorProyectoChart data={porProyecto.map(({ p, r }) => ({ codigo: p.codigo, nombre: p.nombre, ejecucion: r.pctEjecucion, avance: p.avanceFisico }))} />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Alertas de control" description="Generadas automáticamente a partir de los datos" bodyClass="p-0">
          {alertas.length === 0 ? (
            <p className="px-5 py-6 text-sm text-ink-soft">Sin alertas presupuestales.</p>
          ) : (
            <ul className="divide-y divide-line">
              {alertas.map((a, i) => (
                <li key={i} className="flex items-start gap-3 px-5 py-3 text-sm">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-label="Alerta" />
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => setDetalle(a.codigo)} className="font-medium text-navy-900 hover:text-teal-600">{a.codigo}</button>
                    <span className="text-ink-soft"> — {a.texto}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel
          title="Actividades atrasadas"
          description={`Vencidas antes del ${fecha(data.fechaCorte)} y no completadas`}
          bodyClass="p-0"
          actions={<Link href="/demo/actividades?atrasadas=1" className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:text-teal-600">Ver todas <ArrowRight className="h-3.5 w-3.5" /></Link>}
        >
          <ul className="divide-y divide-line">
            {atrasadas.length === 0 && <li className="px-5 py-6 text-sm text-ink-soft">No hay actividades atrasadas.</li>}
            {atrasadas.slice(0, 6).map((a) => (
              <li key={a.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-navy-900">{a.titulo}</div>
                  <div className="text-xs text-ink-faint">{a.proyecto} · {a.responsable} · venció {fecha(a.vencimiento)}</div>
                </div>
                <Badge tono={tonoPrioridad(a.prioridad)}>{a.prioridad}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel className="mt-6" title="Resumen por proyecto" bodyClass="p-0" description="Haz clic en un proyecto para ver su detalle">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="bg-mist/60">
                {["Proyecto", "Aprobado", "Ejecutado", "Comprometido", "Saldo", "% ejecución"].map((h, i) => (
                  <th key={h} className={`px-4 py-2.5 text-xs font-medium text-ink-soft first:pl-5 last:pr-5 ${i === 0 ? "text-left" : "text-right"}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {porProyecto.map(({ p, r }) => (
                <tr key={p.codigo} className="cursor-pointer border-t border-line hover:bg-mist/60" onClick={() => setDetalle(p.codigo)}>
                  <td className="px-4 py-3 pl-5">
                    <button type="button" className="text-left font-medium text-navy-900 hover:text-teal-600" onClick={(e) => { e.stopPropagation(); setDetalle(p.codigo); }}>
                      {p.nombre}
                    </button>
                    <div className="text-xs text-ink-faint">{p.codigo} · {p.estado}</div>
                  </td>
                  <td className="tnum px-4 py-3 text-right" title={cop(r.actualizado)}>{millones(r.actualizado, 1)}</td>
                  <td className="tnum px-4 py-3 text-right" title={cop(r.ejecutado)}>{millones(r.ejecutado, 1)}</td>
                  <td className="tnum px-4 py-3 text-right" title={cop(r.comprometido)}>{millones(r.comprometido, 1)}</td>
                  <td className={`tnum px-4 py-3 text-right ${r.saldo < 0 ? "font-semibold text-bad" : ""}`} title={cop(r.saldo)}>{millones(r.saldo, 1)}</td>
                  <td className="tnum px-4 py-3 pr-5 text-right font-medium">{porcentaje(r.pctEjecucion)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-line-strong bg-mist/60 font-semibold text-navy-900">
                <td className="px-4 py-3 pl-5">Total portafolio</td>
                <td className="tnum px-4 py-3 text-right">{millones(pf.actualizado, 1)}</td>
                <td className="tnum px-4 py-3 text-right">{millones(pf.ejecutado, 1)}</td>
                <td className="tnum px-4 py-3 text-right">{millones(pf.comprometido, 1)}</td>
                <td className="tnum px-4 py-3 text-right">{millones(pf.saldo, 1)}</td>
                <td className="tnum px-4 py-3 pr-5 text-right">{porcentaje(pf.pctEjecucion)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Panel>

      <ProjectDetail codigo={detalle} onClose={() => setDetalle(null)} />
    </>
  );
}
