"use client";

import { useMemo, useState } from "react";
import { Download, Printer } from "lucide-react";
import { PageHeader } from "@/components/demo/AppShell";
import { Panel, td, th, trow } from "@/components/demo/Panel";
import { Button } from "@/components/ui/Button";
import { useDemo } from "@/lib/store";
import { estaAtrasada, indicadores, resumenProyecto, resumenRubro, rubrosDeProyecto } from "@/lib/calc";
import { descargarCSV, numCSV } from "@/lib/csv";
import { fecha, millones, porcentaje } from "@/lib/format";

type Celda = string | number | null;
interface Reporte {
  id: string;
  titulo: string;
  descripcion: string;
  headers: string[];
  /** Filas para la vista (texto formateado) */
  vista: Celda[][];
  /** Filas para CSV (valores numéricos completos) */
  csv: Celda[][];
  alinearDerecha: number[];
}

export default function ReportesPage() {
  const { data } = useDemo();
  const [activo, setActivo] = useState("resumen");

  const reportes: Reporte[] = useMemo(() => {
    const ind = indicadores(data);
    const pf = ind.portafolio;
    const resumen: Reporte = {
      id: "resumen",
      titulo: "Resumen general",
      descripcion: "Indicadores principales del portafolio a la fecha de corte.",
      headers: ["Indicador", "Valor", "Regla de cálculo"],
      alinearDerecha: [1],
      vista: [
        ["Proyectos activos", `${ind.proyectosActivos} de ${ind.totalProyectos}`, "Proyectos que no están finalizados ni suspendidos"],
        ["Presupuesto inicial", millones(pf.inicial, 1), "Suma de presupuestos iniciales"],
        ["Modificaciones", millones(pf.adiciones, 1), "Adiciones menos reducciones"],
        ["Presupuesto aprobado (actualizado)", millones(pf.actualizado, 1), "Inicial + modificaciones"],
        ["Ejecutado", millones(pf.ejecutado, 1), "Costos causados + compras ejecutadas"],
        ["Comprometido", millones(pf.comprometido, 1), "Contratos vigentes + compras aprobadas"],
        ["Saldo disponible", millones(pf.saldo, 1), "Actualizado − ejecutado − comprometido"],
        ["% de ejecución", porcentaje(pf.pctEjecucion), "Ejecutado ÷ actualizado × 100"],
        ["Compras pendientes de aprobación", `${ind.comprasPendientes} (${millones(ind.valorComprasPendientes, 1)})`, "Solicitudes en estado Pendiente de aprobación"],
        ["Actividades atrasadas", `${ind.actividadesAtrasadas} de ${ind.actividadesAbiertas} abiertas`, "Vencidas y no completadas"],
      ],
      csv: [
        ["Proyectos activos", ind.proyectosActivos, "Proyectos que no están finalizados ni suspendidos"],
        ["Presupuesto inicial (COP)", pf.inicial, "Suma de presupuestos iniciales"],
        ["Modificaciones (COP)", pf.adiciones, "Adiciones menos reducciones"],
        ["Presupuesto aprobado (COP)", pf.actualizado, "Inicial + modificaciones"],
        ["Ejecutado (COP)", pf.ejecutado, "Costos causados + compras ejecutadas"],
        ["Comprometido (COP)", pf.comprometido, "Contratos vigentes + compras aprobadas"],
        ["Saldo disponible (COP)", pf.saldo, "Actualizado − ejecutado − comprometido"],
        ["% de ejecución", numCSV(pf.pctEjecucion, 2), "Ejecutado ÷ actualizado × 100"],
        ["Compras pendientes (cantidad)", ind.comprasPendientes, "Pendiente de aprobación"],
        ["Compras pendientes (COP)", ind.valorComprasPendientes, "Pendiente de aprobación"],
        ["Actividades atrasadas", ind.actividadesAtrasadas, "Vencidas y no completadas"],
      ],
    };

    const filasEjec = data.proyectos.flatMap((p) =>
      rubrosDeProyecto(data, p).map((ru) => ({ p, ru, r: resumenRubro(data, p, ru) })),
    );
    const ejecucion: Reporte = {
      id: "ejecucion",
      titulo: "Ejecución presupuestal",
      descripcion: "Detalle por proyecto y rubro con presupuesto, ejecución, compromisos y saldo.",
      headers: ["Proyecto", "Rubro", "Inicial", "Modificaciones", "Actualizado", "Ejecutado", "Comprometido", "Saldo", "% ejecución"],
      alinearDerecha: [2, 3, 4, 5, 6, 7, 8],
      vista: filasEjec.map(({ p, ru, r }) => [p.codigo, ru, millones(r.inicial, 1), millones(r.adiciones, 1), millones(r.actualizado, 1), millones(r.ejecutado, 1), millones(r.comprometido, 1), millones(r.saldo, 1), porcentaje(r.pctEjecucion)]),
      csv: filasEjec.map(({ p, ru, r }) => [p.codigo, ru, r.inicial, r.adiciones, r.actualizado, r.ejecutado, r.comprometido, r.saldo, numCSV(r.pctEjecucion, 2)]),
    };

    const estado: Reporte = {
      id: "estado",
      titulo: "Estado de proyectos",
      descripcion: "Situación de cada proyecto: estado, responsable, avance físico, ejecución y actividades.",
      headers: ["Código", "Proyecto", "Responsable", "Estado", "Fin previsto", "Avance físico", "% ejecución", "Actividades abiertas", "Atrasadas"],
      alinearDerecha: [5, 6, 7, 8],
      vista: [],
      csv: [],
    };
    for (const p of data.proyectos) {
      const r = resumenProyecto(data, p);
      const acts = data.actividades.filter((a) => a.proyecto === p.codigo);
      const abiertas = acts.filter((a) => a.estado !== "Completada").length;
      const atr = acts.filter((a) => estaAtrasada(a.vencimiento, a.estado, data.fechaCorte)).length;
      estado.vista.push([p.codigo, p.nombre, p.responsable, p.estado, fecha(p.fechaFin), `${p.avanceFisico} %`, porcentaje(r.pctEjecucion), abiertas, atr]);
      estado.csv.push([p.codigo, p.nombre, p.responsable, p.estado, p.fechaFin, p.avanceFisico, numCSV(r.pctEjecucion, 2), abiertas, atr]);
    }

    const pend = data.compras.filter((c) => c.estado === "Pendiente de aprobación" || c.estado === "Borrador");
    const compras: Reporte = {
      id: "compras",
      titulo: "Compras pendientes",
      descripcion: "Solicitudes en borrador o pendientes de aprobación, con el saldo actual del rubro.",
      headers: ["Número", "Proyecto", "Rubro", "Descripción", "Solicitante", "Fecha", "Estado", "Valor", "Saldo del rubro"],
      alinearDerecha: [7, 8],
      vista: [],
      csv: [],
    };
    for (const c of pend) {
      const p = data.proyectos.find((x) => x.codigo === c.proyecto);
      const saldo = p ? resumenRubro(data, p, c.rubro).saldo : null;
      compras.vista.push([c.numero, c.proyecto, c.rubro, c.descripcion, c.solicitante, fecha(c.fecha), c.estado, millones(c.valor, 1), saldo === null ? "—" : millones(saldo, 1)]);
      compras.csv.push([c.numero, c.proyecto, c.rubro, c.descripcion, c.solicitante, c.fecha, c.estado, c.valor, saldo]);
    }
    return [resumen, ejecucion, estado, compras];
  }, [data]);

  const r = reportes.find((x) => x.id === activo) ?? reportes[0];

  return (
    <>
      <PageHeader
        title="Reportes"
        description="Reportes generados en el momento a partir de los datos de la demostración. Se pueden exportar a CSV (compatible con Excel) o imprimir."
      />

      <div className="no-print mb-4 flex gap-1 overflow-x-auto border-b border-line" role="tablist" aria-label="Reportes disponibles">
        {reportes.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={x.id === r.id}
            onClick={() => setActivo(x.id)}
            className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium ${x.id === r.id ? "border-teal-500 text-navy-900" : "border-transparent text-ink-soft hover:text-navy-900"}`}
          >
            {x.titulo}
          </button>
        ))}
      </div>

      <Panel
        bodyClass="p-0"
        title={`${r.titulo} — ${data.empresa}`}
        description={`${r.descripcion} Fecha de corte: ${fecha(data.fechaCorte)}. Datos ficticios.`}
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => window.print()}><Printer className="h-3.5 w-3.5" aria-hidden="true" />Imprimir</Button>
            <Button size="sm" onClick={() => descargarCSV(`control360-${r.id}-${data.fechaCorte}`, r.headers, r.csv)}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />Exportar CSV
            </Button>
          </>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-mist/60">
              <tr>{r.headers.map((h, i) => <th key={h} className={`${th} ${r.alinearDerecha.includes(i) ? "text-right" : ""}`}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {r.vista.map((row, i) => (
                <tr key={i} className={trow}>
                  {row.map((c, j) => (
                    <td key={j} className={`${td} ${r.alinearDerecha.includes(j) ? "tnum text-right" : ""} ${j === 0 ? "font-medium text-navy-900" : ""}`}>{c ?? "—"}</td>
                  ))}
                </tr>
              ))}
              {r.vista.length === 0 && (
                <tr><td colSpan={r.headers.length} className="px-5 py-10 text-center text-ink-soft">No hay registros para este reporte.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="border-t border-line px-5 py-3 text-xs text-ink-faint">
          La vista muestra cifras en millones de COP; el CSV incluye los valores completos en pesos, separados por punto y coma.
        </p>
      </Panel>
    </>
  );
}
