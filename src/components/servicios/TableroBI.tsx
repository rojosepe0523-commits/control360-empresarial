"use client";

import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download } from "lucide-react";
import { CARTERA, LINEAS, MESES, REGIONES, VENTAS } from "@/data/ventas-demo";
import { Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { descargarCSV } from "@/lib/csv";
import { mesCorto, millones, porcentaje } from "@/lib/format";
import { pct } from "@/lib/calc";

const S = { ventas: "#14A89A", meta: "#2A76B8", margen: "#8A6FB0", alerta: "#D9962B" };
const tick = { fill: "#596773", fontSize: 12 };
const grid = "#E2E7EB";
const legendText = (v: string) => <span style={{ color: "#596773" }}>{v}</span>;

/* eslint-disable @typescript-eslint/no-explicit-any */
function Tip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-white px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-semibold text-navy-900">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
          <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} />
          <span className="text-ink-soft">{p.name}</span>
          <span className="tnum ml-auto pl-4 font-medium text-navy-900">{millones(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export function TableroBI() {
  const [region, setRegion] = useState("");
  const [linea, setLinea] = useState("");
  const [hasta, setHasta] = useState(MESES[MESES.length - 1]);

  const filas = useMemo(
    () => VENTAS.filter((v) => (!region || v.region === region) && (!linea || v.linea === linea) && v.mes <= hasta),
    [region, linea, hasta],
  );

  const total = (k: "ventas" | "meta" | "costo" | "pedidos", xs = filas) => xs.reduce((a, f) => a + f[k], 0);
  const ventas = total("ventas");
  const meta = total("meta");
  const margen = ventas - total("costo");
  const mesActual = filas.filter((f) => f.mes === hasta);
  const idx = MESES.indexOf(hasta);
  const mesAnterior = idx > 0 ? filas.filter((f) => f.mes === MESES[idx - 1]) : [];
  const varMes = mesAnterior.length ? pct(total("ventas", mesActual) - total("ventas", mesAnterior), total("ventas", mesAnterior)) : null;

  const porMes = MESES.filter((m) => m <= hasta).map((m) => {
    const xs = filas.filter((f) => f.mes === m);
    return { mes: mesCorto(m), Ventas: total("ventas", xs), Meta: total("meta", xs) };
  });
  const porRegion = REGIONES.filter((r) => !region || r === region).map((r) => {
    const xs = filas.filter((f) => f.region === r);
    return { region: r, Ventas: total("ventas", xs), Meta: total("meta", xs), cumplimiento: pct(total("ventas", xs), total("meta", xs)) };
  });
  const porLinea = LINEAS.filter((l) => !linea || l === linea).map((l) => {
    const xs = filas.filter((f) => f.linea === l);
    const v = total("ventas", xs);
    return { linea: l, ventas: v, margen: pct(v - total("costo", xs), v), participacion: pct(v, ventas) };
  }).sort((a, b) => b.ventas - a.ventas);
  const cartera = CARTERA.filter((c) => !region || c.region === region);
  const rangos = ["Al día", "1–30 días", "31–60 días", "61–90 días", "Más de 90"] as const;
  const porRango = rangos.map((r) => ({ rango: r, Valor: cartera.filter((c) => c.rango === r).reduce((a, c) => a + c.valor, 0) }));
  const carteraTotal = porRango.reduce((a, r) => a + r.Valor, 0);
  const vencidaMas60 = porRango.slice(3).reduce((a, r) => a + r.Valor, 0);

  const cumplimiento = pct(ventas, meta);

  const exportar = () =>
    descargarCSV(
      `tablero-ventas-ejemplo-${hasta}`,
      ["Mes", "Región", "Línea", "Ventas", "Meta", "Costo", "Pedidos"],
      filas.map((f) => [f.mes, f.region, f.linea, f.ventas, f.meta, f.costo, f.pedidos]),
    );

  return (
    <div className="rounded-3xl border border-line bg-mist p-4 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Tablero comercial · Distribuidora de ejemplo</div>
          <div className="text-lg font-semibold text-navy-900">Ventas acumuladas a {mesCorto(hasta)} 2026</div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Región" className="h-9 text-xs">
            <option value="">Todas las regiones</option>
            {REGIONES.map((r) => <option key={r}>{r}</option>)}
          </Select>
          <Select value={linea} onChange={(e) => setLinea(e.target.value)} aria-label="Línea de producto" className="h-9 text-xs">
            <option value="">Todas las líneas</option>
            {LINEAS.map((r) => <option key={r}>{r}</option>)}
          </Select>
          <Select value={hasta} onChange={(e) => setHasta(e.target.value)} aria-label="Hasta el mes" className="h-9 text-xs">
            {MESES.map((m) => <option key={m} value={m}>Hasta {mesCorto(m)}</option>)}
          </Select>
          <Button variant="secondary" size="sm" onClick={exportar} className="h-9"><Download className="h-3.5 w-3.5" aria-hidden="true" />CSV</Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
        {[
          { k: "Ventas", v: millones(ventas), d: `Meta ${millones(meta)}` },
          { k: "Cumplimiento de meta", v: porcentaje(cumplimiento), d: cumplimiento !== null && cumplimiento >= 100 ? "Sobre la meta" : "Bajo la meta", warn: cumplimiento !== null && cumplimiento < 100 },
          { k: "Margen bruto", v: porcentaje(pct(margen, ventas)), d: millones(margen) },
          { k: `Variación ${mesCorto(hasta)} vs. mes anterior`, v: varMes === null ? "—" : `${varMes > 0 ? "+" : ""}${porcentaje(varMes)}`, d: "Ventas del mes" },
          { k: "Cartera vencida > 60 días", v: porcentaje(pct(vencidaMas60, carteraTotal)), d: millones(vencidaMas60), warn: (pct(vencidaMas60, carteraTotal) ?? 0) > 8 },
        ].map((x) => (
          <div key={x.k} className="bg-white px-4 py-3">
            <div className="text-xs text-ink-soft">{x.k}</div>
            <div className={`tnum mt-1 text-xl font-semibold ${x.warn ? "text-warn" : "text-navy-900"}`}>{x.v}</div>
            <div className="text-xs text-ink-faint">{x.d}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <div className="min-w-0 rounded-xl border border-line bg-white p-4 xl:col-span-2">
          <div className="text-sm font-semibold text-navy-900">Ventas vs. meta por mes</div>
          <div className="mt-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={porMes} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={grid} />
                <XAxis dataKey="mes" tick={tick} axisLine={{ stroke: grid }} tickLine={false} />
                <YAxis tick={tick} axisLine={false} tickLine={false} width={72} tickFormatter={(v) => `${Math.round(v / 1e6).toLocaleString("es-CO")} M`} />
                <Tooltip content={<Tip />} cursor={{ fill: "#F3F5F7" }} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="square" iconSize={10} formatter={legendText} />
                <Bar dataKey="Ventas" fill={S.ventas} radius={[4, 4, 0, 0]} />
                <Line dataKey="Meta" stroke={S.meta} strokeWidth={2} dot={{ r: 3 }} type="monotone" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-line bg-white p-4">
          <div className="text-sm font-semibold text-navy-900">Cumplimiento por región</div>
          <ul className="mt-4 space-y-4">
            {porRegion.map((r) => (
              <li key={r.region}>
                <div className="flex justify-between text-sm"><span className="text-navy-900">{r.region}</span><span className={`tnum font-medium ${(r.cumplimiento ?? 0) < 100 ? "text-warn" : "text-ok"}`}>{porcentaje(r.cumplimiento)}</span></div>
                <div className="relative mt-1.5 h-2 rounded-full bg-mist">
                  <div className="h-2 rounded-full bg-serie-ejecutado" style={{ width: `${Math.min(100, (r.cumplimiento ?? 0) / 1.2)}%` }} />
                  <div className="absolute top-[-3px] h-3.5 w-0.5 bg-navy-900" style={{ left: `${100 / 1.2}%` }} title="Meta" />
                </div>
                <div className="tnum mt-1 text-xs text-ink-faint">{millones(r.Ventas)} de {millones(r.Meta)}</div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-faint">La línea vertical marca el 100 % de la meta.</p>
        </div>
        <div className="min-w-0 rounded-xl border border-line bg-white p-4 xl:col-span-2">
          <div className="text-sm font-semibold text-navy-900">Líneas de producto</div>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[420px] text-sm">
              <thead><tr className="text-left text-xs text-ink-faint"><th className="py-2 font-medium">Línea</th><th className="py-2 text-right font-medium">Ventas</th><th className="py-2 text-right font-medium">Participación</th><th className="py-2 text-right font-medium">Margen</th></tr></thead>
              <tbody>
                {porLinea.map((l) => (
                  <tr key={l.linea} className="border-t border-line">
                    <td className="py-2.5 text-navy-900">{l.linea}</td>
                    <td className="tnum py-2.5 text-right">{millones(l.ventas)}</td>
                    <td className="py-2.5 text-right">
                      <span className="inline-flex items-center gap-2">
                        <span className="hidden h-1.5 w-20 rounded-full bg-mist sm:inline-block"><span className="block h-full rounded-full bg-serie-aprobado" style={{ width: `${l.participacion ?? 0}%` }} /></span>
                        <span className="tnum w-12">{porcentaje(l.participacion, 0)}</span>
                      </span>
                    </td>
                    <td className="tnum py-2.5 text-right">{porcentaje(l.margen)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-line bg-white p-4">
          <div className="text-sm font-semibold text-navy-900">Cartera por edades</div>
          <div className="mt-2 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={porRango} layout="vertical" margin={{ top: 0, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid horizontal={false} stroke={grid} />
                <XAxis type="number" tick={tick} axisLine={false} tickLine={false} tickFormatter={(v) => `${Math.round(v / 1e6)} M`} />
                <YAxis type="category" dataKey="rango" tick={tick} width={80} axisLine={{ stroke: grid }} tickLine={false} />
                <Tooltip content={<Tip />} cursor={{ fill: "#F3F5F7" }} />
                <Bar dataKey="Valor" fill={S.alerta} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-ink-faint">Datos ficticios de una distribuidora de ejemplo. En un proyecto real el tablero se alimenta del ERP, el sistema de facturación o las hojas de la empresa y se actualiza solo.</p>
    </div>
  );
}
