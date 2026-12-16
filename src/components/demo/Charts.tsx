"use client";

import { useState } from "react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart,
} from "recharts";
import { millones, porcentaje, mesCorto } from "@/lib/format";

export const SERIES = {
  aprobado: "#2A76B8",
  ejecutado: "#14A89A",
  comprometido: "#D9962B",
  cuarta: "#8A6FB0",
  disponible: "#D5DCE2",
};

const axisTick = { fill: "#596773", fontSize: 12 };
const grid = "#E2E7EB";

function TooltipBox({ title, rows }: { title: string; rows: { color: string; label: string; value: string }[] }) {
  return (
    <div className="rounded-lg border border-line bg-white px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-semibold text-navy-900">{title}</div>
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-2 py-0.5">
          <span className="h-2 w-2 rounded-sm" style={{ background: r.color }} />
          <span className="text-ink-soft">{r.label}</span>
          <span className="tnum ml-auto pl-4 font-medium text-navy-900">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

const legendStyle = { fontSize: 12, color: "#596773", paddingTop: 8 };
const legendText = (value: string) => <span style={{ color: "#596773" }}>{value}</span>;

/* eslint-disable @typescript-eslint/no-explicit-any */
export function AprobadoVsEjecutadoChart({ data }: { data: { codigo: string; nombre: string; aprobado: number; ejecutado: number }[] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={2} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke={grid} />
          <XAxis dataKey="codigo" tick={axisTick} axisLine={{ stroke: grid }} tickLine={false} />
          <YAxis tick={axisTick} axisLine={false} tickLine={false} width={72} tickFormatter={(v) => `${(v / 1e6).toLocaleString("es-CO")} M`} />
          <Tooltip
            cursor={{ fill: "#F3F5F7" }}
            content={({ active, payload }: any) =>
              active && payload?.length ? (
                <TooltipBox
                  title={`${payload[0].payload.codigo} · ${payload[0].payload.nombre}`}
                  rows={[
                    { color: SERIES.aprobado, label: "Aprobado (actualizado)", value: millones(payload[0].payload.aprobado) },
                    { color: SERIES.ejecutado, label: "Ejecutado", value: millones(payload[0].payload.ejecutado) },
                  ]}
                />
              ) : null
            }
          />
          <Legend wrapperStyle={legendStyle} iconType="square" iconSize={10} formatter={legendText} />
          <Bar dataKey="aprobado" name="Aprobado (actualizado)" fill={SERIES.aprobado} radius={[4, 4, 0, 0]} />
          <Bar dataKey="ejecutado" name="Ejecutado" fill={SERIES.ejecutado} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EjecucionPorProyectoChart({ data }: { data: { codigo: string; nombre: string; ejecucion: number | null; avance: number }[] }) {
  const rows = data.map((d) => ({ ...d, ejecucionV: d.ejecucion ?? 0 }));
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }} barGap={2} barCategoryGap="26%">
          <CartesianGrid horizontal={false} stroke={grid} />
          <XAxis type="number" domain={[0, 100]} tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => `${v} %`} />
          <YAxis type="category" dataKey="codigo" tick={axisTick} axisLine={{ stroke: grid }} tickLine={false} width={72} />
          <Tooltip
            cursor={{ fill: "#F3F5F7" }}
            content={({ active, payload }: any) =>
              active && payload?.length ? (
                <TooltipBox
                  title={`${payload[0].payload.codigo} · ${payload[0].payload.nombre}`}
                  rows={[
                    { color: SERIES.ejecutado, label: "Ejecución financiera", value: porcentaje(payload[0].payload.ejecucion) },
                    { color: SERIES.cuarta, label: "Avance físico", value: porcentaje(payload[0].payload.avance, 0) },
                  ]}
                />
              ) : null
            }
          />
          <Legend wrapperStyle={legendStyle} iconType="square" iconSize={10} formatter={legendText} />
          <Bar dataKey="ejecucionV" name="Ejecución financiera" fill={SERIES.ejecutado} radius={[0, 4, 4, 0]} />
          <Bar dataKey="avance" name="Avance físico" fill={SERIES.cuarta} radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EvolucionMensualChart({ data, presupuesto }: { data: { mes: string; ejecutado: number; acumulado: number }[]; presupuesto: number }) {
  const [modo, setModo] = useState<"mensual" | "acumulado">("mensual");
  const rows = data.map((d) => ({ ...d, label: mesCorto(d.mes) }));
  return (
    <div>
      <div className="mb-3 inline-flex rounded-lg border border-line p-0.5 text-xs" role="group" aria-label="Tipo de vista">
        {(["mensual", "acumulado"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setModo(m)}
            aria-pressed={modo === m}
            className={`rounded-md px-3 py-1 font-medium capitalize ${modo === m ? "bg-navy-900 text-white" : "text-ink-soft hover:text-navy-900"}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {modo === "mensual" ? (
            <BarChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={grid} />
              <XAxis dataKey="label" tick={axisTick} axisLine={{ stroke: grid }} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} width={72} tickFormatter={(v) => `${(v / 1e6).toLocaleString("es-CO")} M`} />
              <Tooltip
                cursor={{ fill: "#F3F5F7" }}
                content={({ active, payload }: any) =>
                  active && payload?.length ? (
                    <TooltipBox title={payload[0].payload.mes} rows={[{ color: SERIES.ejecutado, label: "Ejecutado en el mes", value: millones(payload[0].payload.ejecutado) }]} />
                  ) : null
                }
              />
              <Bar dataKey="ejecutado" name="Ejecutado en el mes" fill={SERIES.ejecutado} radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <AreaChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={grid} />
              <XAxis dataKey="label" tick={axisTick} axisLine={{ stroke: grid }} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} width={72} domain={[0, Math.max(presupuesto, 1)]} tickFormatter={(v) => `${Math.round(v / 1e6).toLocaleString("es-CO")} M`} />
              <Tooltip
                content={({ active, payload }: any) =>
                  active && payload?.length ? (
                    <TooltipBox
                      title={payload[0].payload.mes}
                      rows={[
                        { color: SERIES.ejecutado, label: "Ejecutado acumulado", value: millones(payload[0].payload.acumulado) },
                        { color: SERIES.aprobado, label: "Presupuesto actualizado", value: millones(presupuesto) },
                      ]}
                    />
                  ) : null
                }
              />
              <Area type="monotone" dataKey="acumulado" name="Ejecutado acumulado" stroke={SERIES.ejecutado} strokeWidth={2} fill={SERIES.ejecutado} fillOpacity={0.12} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      {modo === "acumulado" && <p className="mt-2 text-xs text-ink-faint">El eje vertical llega hasta el presupuesto actualizado del portafolio ({millones(presupuesto)}).</p>}
    </div>
  );
}

export const COLOR_ESTADO: Record<string, string> = {
  "En ejecución": SERIES.aprobado,
  "En riesgo": SERIES.comprometido,
  Planeación: SERIES.cuarta,
  Finalizado: SERIES.ejecutado,
  Suspendido: "#7D8A95",
};

export function EstadoProyectosChart({ data }: { data: { estado: string; cantidad: number }[] }) {
  const total = data.reduce((a, b) => a + b.cantidad, 0);
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
      <div className="relative h-44 w-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="cantidad" nameKey="estado" innerRadius="64%" outerRadius="100%" paddingAngle={2} stroke="#fff" strokeWidth={2} isAnimationActive={false}>
              {data.map((d) => <Cell key={d.estado} fill={COLOR_ESTADO[d.estado] ?? "#7D8A95"} />)}
            </Pie>
            <Tooltip
              content={({ active, payload }: any) =>
                active && payload?.length ? (
                  <TooltipBox title={payload[0].name} rows={[{ color: COLOR_ESTADO[payload[0].name] ?? "#7D8A95", label: "Proyectos", value: String(payload[0].value) }]} />
                ) : null
              }
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="tnum text-2xl font-semibold text-navy-900">{total}</span>
          <span className="text-xs text-ink-soft">proyectos</span>
        </div>
      </div>
      <ul className="w-full space-y-2 text-sm">
        {data.map((d) => (
          <li key={d.estado} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLOR_ESTADO[d.estado] ?? "#7D8A95" }} aria-hidden="true" />
            <span className="text-ink-soft">{d.estado}</span>
            <span className="tnum ml-auto font-medium text-navy-900">{d.cantidad}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
