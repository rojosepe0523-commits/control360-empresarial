"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, LayoutList, Columns3, Search } from "lucide-react";
import { PageHeader } from "@/components/demo/AppShell";
import { EmptyState, KpiStrip, Panel, td, th, trow } from "@/components/demo/Panel";
import { Badge, tonoActividad, tonoPrioridad } from "@/components/ui/Badge";
import { Select, inputClass } from "@/components/ui/Field";
import { useDemo } from "@/lib/store";
import { estaAtrasada } from "@/lib/calc";
import { fecha } from "@/lib/format";
import { useQueryParam } from "@/lib/useQueryParam";
import { ESTADOS_ACTIVIDAD, PRIORIDADES, type Actividad } from "@/lib/types";

export default function ActividadesPage() {
  const { data, dispatch } = useDemo();
  const qpAtrasadas = useQueryParam("atrasadas");
  const [q, setQ] = useState("");
  const [proyecto, setProyecto] = useState("");
  const [estado, setEstado] = useState("");
  const [prioridad, setPrioridad] = useState("");
  const [soloAtrasadas, setSoloAtrasadas] = useState(false);
  const [vista, setVista] = useState<"lista" | "tablero">("lista");

  useEffect(() => {
    if (qpAtrasadas === "1") setSoloAtrasadas(true);
  }, [qpAtrasadas]);

  const atrasada = (a: Actividad) => estaAtrasada(a.vencimiento, a.estado, data.fechaCorte);

  const filas = useMemo(() => {
    const t = q.trim().toLowerCase();
    return data.actividades
      .filter((a) => !proyecto || a.proyecto === proyecto)
      .filter((a) => !estado || a.estado === estado)
      .filter((a) => !prioridad || a.prioridad === prioridad)
      .filter((a) => !soloAtrasadas || estaAtrasada(a.vencimiento, a.estado, data.fechaCorte))
      .filter((a) => !t || [a.titulo, a.responsable, a.id].some((x) => x.toLowerCase().includes(t)))
      .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));
  }, [data, q, proyecto, estado, prioridad, soloAtrasadas]);

  const cambiar = (id: string, nuevo: string) => dispatch({ type: "cambiarEstadoActividad", id, estado: nuevo });
  const conteo = (e: string) => data.actividades.filter((a) => a.estado === e).length;
  const nAtrasadas = data.actividades.filter(atrasada).length;
  const filtrosActivos = q || proyecto || estado || prioridad || soloAtrasadas;

  return (
    <>
      <PageHeader
        title="Seguimiento de actividades"
        description={`Una actividad está atrasada si su vencimiento es anterior a la fecha de corte (${fecha(data.fechaCorte)}) y no está completada.`}
      />

      <KpiStrip
        cols="lg:grid-cols-5"
        items={[
          ...ESTADOS_ACTIVIDAD.map((e) => ({ label: e, value: conteo(e) })),
          { label: "Atrasadas", value: nAtrasadas, tone: nAtrasadas ? ("bad" as const) : ("default" as const), detail: "Requieren atención" },
        ]}
      />

      <Panel className="mt-6" bodyClass="p-0">
        <div className="flex flex-col gap-3 border-b border-line p-4 xl:flex-row xl:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input className={`${inputClass} pl-9`} placeholder="Buscar actividad o responsable" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar actividades" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:flex">
            <Select value={proyecto} onChange={(e) => setProyecto(e.target.value)} aria-label="Filtrar por proyecto" className="xl:w-40">
              <option value="">Todos los proyectos</option>
              {data.proyectos.map((p) => <option key={p.codigo} value={p.codigo}>{p.codigo}</option>)}
            </Select>
            <Select value={estado} onChange={(e) => setEstado(e.target.value)} aria-label="Filtrar por estado" className="xl:w-40">
              <option value="">Todos los estados</option>
              {ESTADOS_ACTIVIDAD.map((e) => <option key={e}>{e}</option>)}
            </Select>
            <Select value={prioridad} onChange={(e) => setPrioridad(e.target.value)} aria-label="Filtrar por prioridad" className="xl:w-40">
              <option value="">Todas las prioridades</option>
              {PRIORIDADES.map((e) => <option key={e}>{e}</option>)}
            </Select>
          </div>
          <label className="flex items-center gap-2 text-sm text-navy-900">
            <input type="checkbox" checked={soloAtrasadas} onChange={(e) => setSoloAtrasadas(e.target.checked)} className="h-4 w-4 accent-teal-600" />
            Solo atrasadas
          </label>
        </div>
        <div className="flex items-center justify-between gap-3 px-5 py-2.5 text-xs text-ink-soft">
          <span>
            {filas.length} de {data.actividades.length} actividades
            {filtrosActivos && (
              <button type="button" className="ml-3 font-medium text-navy-700 hover:text-teal-600" onClick={() => { setQ(""); setProyecto(""); setEstado(""); setPrioridad(""); setSoloAtrasadas(false); }}>
                Limpiar filtros
              </button>
            )}
          </span>
          <div className="inline-flex rounded-lg border border-line p-0.5" role="group" aria-label="Vista">
            {([["lista", LayoutList, "Lista"], ["tablero", Columns3, "Tablero"]] as const).map(([v, Icon, label]) => (
              <button key={v} type="button" onClick={() => setVista(v)} aria-pressed={vista === v} className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium ${vista === v ? "bg-navy-900 text-white" : "text-ink-soft hover:text-navy-900"}`}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>

        {vista === "lista" ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="bg-mist/60">
                <tr>
                  <th className={th}>Actividad</th>
                  <th className={th}>Proyecto</th>
                  <th className={th}>Responsable</th>
                  <th className={th}>Vencimiento</th>
                  <th className={th}>Prioridad</th>
                  <th className={`${th} w-48`}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {filas.map((a) => (
                  <tr key={a.id} className={trow}>
                    <td className={td}>
                      <div className="font-medium text-navy-900">{a.titulo}</div>
                      <div className="text-xs text-ink-faint">{a.id}</div>
                    </td>
                    <td className={`${td} tnum text-ink-soft`}>{a.proyecto}</td>
                    <td className={td}>{a.responsable}</td>
                    <td className={`${td} whitespace-nowrap`}>
                      <span className={atrasada(a) ? "font-medium text-bad" : ""}>{fecha(a.vencimiento)}</span>
                      {atrasada(a) && <div className="flex items-center gap-1 text-xs font-medium text-bad"><AlertCircle className="h-3 w-3" aria-hidden="true" />Atrasada</div>}
                    </td>
                    <td className={td}><Badge tono={tonoPrioridad(a.prioridad)}>{a.prioridad}</Badge></td>
                    <td className={td}><EstadoSelect a={a} onChange={cambiar} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filas.length === 0 && <EmptyState>No hay actividades que coincidan con los filtros.</EmptyState>}
          </div>
        ) : (
          <div className="grid gap-4 overflow-x-auto p-4 md:grid-cols-2 xl:grid-cols-4">
            {ESTADOS_ACTIVIDAD.map((e) => {
              const col = filas.filter((a) => a.estado === e);
              return (
                <div key={e} className="rounded-lg bg-mist p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <Badge tono={tonoActividad(e)}>{e}</Badge>
                    <span className="tnum text-xs text-ink-soft">{col.length}</span>
                  </div>
                  <ul className="space-y-2">
                    {col.length === 0 && <li className="py-4 text-center text-xs text-ink-faint">Sin actividades</li>}
                    {col.map((a) => (
                      <li key={a.id} className={`rounded-lg border bg-white p-3 ${atrasada(a) ? "border-bad/40" : "border-line"}`}>
                        <div className="text-sm font-medium text-navy-900">{a.titulo}</div>
                        <div className="mt-1 text-xs text-ink-faint">{a.proyecto} · {a.responsable}</div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className={`text-xs ${atrasada(a) ? "font-medium text-bad" : "text-ink-soft"}`}>{atrasada(a) ? "Atrasada · " : ""}{fecha(a.vencimiento)}</span>
                          <Badge tono={tonoPrioridad(a.prioridad)} dot={false}>{a.prioridad}</Badge>
                        </div>
                        <div className="mt-2"><EstadoSelect a={a} onChange={cambiar} /></div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
        <p className="border-t border-line px-5 py-3 text-xs text-ink-faint">Los cambios de estado son demostrativos y se guardan solo en este navegador.</p>
      </Panel>
    </>
  );
}

function EstadoSelect({ a, onChange }: { a: Actividad; onChange: (id: string, estado: string) => void }) {
  return (
    <Select value={a.estado} onChange={(e) => onChange(a.id, e.target.value)} aria-label={`Estado de ${a.titulo}`} className="h-8 text-xs">
      {ESTADOS_ACTIVIDAD.map((e) => <option key={e}>{e}</option>)}
    </Select>
  );
}
