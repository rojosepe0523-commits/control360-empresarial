"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, FileSearch, Inbox, NotebookPen, Play, RotateCcw, XCircle } from "lucide-react";
import { clasificarSolicitud, extraerFactura, resumirReunion, type Clasificacion, type DatosFactura, type ResumenReunion } from "@/lib/simulaciones";
import { EJEMPLOS_IA } from "./ejemplosIA";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const TABS = [
  { id: "clasificador", label: "Clasificar solicitudes", icon: Inbox },
  { id: "facturas", label: "Leer facturas", icon: FileSearch },
  { id: "resumen", label: "Resumir reuniones", icon: NotebookPen },
] as const;

type TabId = (typeof TABS)[number]["id"];

const area = "w-full rounded-xl border border-line-strong bg-white p-3 text-sm leading-relaxed text-ink focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20";

export function DemosIA() {
  const [tab, setTab] = useState<TabId>("clasificador");
  return (
    <div>
      <div className="flex gap-1 overflow-x-auto border-b border-line" role="tablist" aria-label="Demostraciones">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium ${tab === id ? "border-teal-500 text-navy-900" : "border-transparent text-ink-soft hover:text-navy-900"}`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      <div className="pt-6" role="tabpanel">
        {tab === "clasificador" && <Clasificador />}
        {tab === "facturas" && <Facturas />}
        {tab === "resumen" && <Resumen />}
      </div>
      <p className="mt-6 flex gap-2 rounded-lg bg-info-bg p-3 text-xs text-info">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
        Demostración simulada: las respuestas se calculan con reglas en tu navegador y no se envía nada a ningún servicio. En una implementación, un modelo de IA hace la interpretación y el flujo agrega validaciones y revisión humana.
      </p>
    </div>
  );
}

function Panel({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint">{titulo}</div>
      {children}
    </div>
  );
}

function Clasificador() {
  const [texto, setTexto] = useState(EJEMPLOS_IA.solicitudes[0].texto);
  const [r, setR] = useState<Clasificacion | null>(null);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel titulo="Entrada · correo o formulario">
        <div className="mb-3 flex flex-wrap gap-2">
          {EJEMPLOS_IA.solicitudes.map((e) => (
            <button key={e.etiqueta} type="button" onClick={() => { setTexto(e.texto); setR(null); }} className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft hover:border-teal-500 hover:text-navy-900">
              {e.etiqueta}
            </button>
          ))}
        </div>
        <label htmlFor="ia-sol" className="sr-only">Texto de la solicitud</label>
        <textarea id="ia-sol" rows={6} className={area} value={texto} onChange={(e) => { setTexto(e.target.value); setR(null); }} />
        <Button className="mt-3" onClick={() => setR(clasificarSolicitud(texto))} disabled={texto.trim().length < 10}>
          <Play className="h-4 w-4" aria-hidden="true" />Clasificar
        </Button>
      </Panel>
      <Panel titulo="Salida · registro generado">
        {!r ? (
          <p className="py-10 text-center text-sm text-ink-soft">Escribe o elige una solicitud y pulsa Clasificar.</p>
        ) : (
          <div className="space-y-4 text-sm" aria-live="polite">
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-xs text-ink-faint">Categoría</dt><dd className="font-semibold text-navy-900">{r.categoria}</dd></div>
              <div><dt className="text-xs text-ink-faint">Área responsable</dt><dd className="font-semibold text-navy-900">{r.area}</dd></div>
              <div><dt className="text-xs text-ink-faint">Prioridad</dt><dd><Badge tono={r.prioridad === "Alta" ? "bad" : r.prioridad === "Media" ? "warn" : "neutral"}>{r.prioridad}</Badge></dd></div>
              <div>
                <dt className="text-xs text-ink-faint">Confianza</dt>
                <dd className="flex items-center gap-2">
                  <span className="h-1.5 flex-1 rounded-full bg-mist"><span className="block h-full rounded-full bg-teal-500" style={{ width: `${r.confianza * 100}%` }} /></span>
                  <span className="tnum text-xs text-ink-soft">{Math.round(r.confianza * 100)} %</span>
                </dd>
              </div>
            </dl>
            <div><div className="text-xs text-ink-faint">Resumen</div><p className="text-navy-900">{r.resumen}</p></div>
            {r.palabrasClave.length > 0 && (
              <div className="flex flex-wrap gap-1.5">{r.palabrasClave.map((k) => <span key={k} className="rounded bg-mist px-2 py-0.5 text-xs text-ink-soft">{k}</span>)}</div>
            )}
            <div className={`flex gap-2 rounded-lg p-3 text-xs ${r.revisionHumana ? "bg-warn-bg text-warn" : "bg-ok-bg text-ok"}`}>
              {r.revisionHumana ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
              {r.revisionHumana ? "Confianza baja: la solicitud pasa a revisión de una persona antes de asignarse." : `Se registra y se notifica automáticamente al área de ${r.area}.`}
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}

const money = (v: number | null) => (v === null ? "—" : `$ ${v.toLocaleString("es-CO")}`);

function Facturas() {
  const [texto, setTexto] = useState(EJEMPLOS_IA.factura);
  const [r, setR] = useState<DatosFactura | null>(null);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel titulo="Entrada · texto de la factura (PDF leído)">
        <label htmlFor="ia-fac" className="sr-only">Texto de la factura</label>
        <textarea id="ia-fac" rows={13} className={`${area} font-mono text-xs`} value={texto} onChange={(e) => { setTexto(e.target.value); setR(null); }} />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => setR(extraerFactura(texto))}><Play className="h-4 w-4" aria-hidden="true" />Extraer y validar</Button>
          <Button variant="secondary" onClick={() => { setTexto(EJEMPLOS_IA.factura.replace("4.893.000", "4.983.000")); setR(null); }}>Probar con un error</Button>
          <Button variant="ghost" onClick={() => { setTexto(EJEMPLOS_IA.factura); setR(null); }}><RotateCcw className="h-4 w-4" aria-hidden="true" />Restaurar</Button>
        </div>
        <p className="mt-2 text-xs text-ink-faint">Proveedor y datos ficticios.</p>
      </Panel>
      <Panel titulo="Salida · datos para radicación">
        {!r ? (
          <p className="py-10 text-center text-sm text-ink-soft">Pulsa «Extraer y validar».</p>
        ) : (
          <div className="space-y-4 text-sm" aria-live="polite">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              {[
                ["Proveedor", r.proveedor ?? "—"],
                ["NIT", r.nit ?? "—"],
                ["Factura", r.numero ?? "—"],
                ["Fecha", r.fecha ?? "—"],
                ["Subtotal", money(r.subtotal)],
                ["IVA", money(r.iva)],
                ["Retención", money(r.retencion)],
                ["Total", money(r.total)],
              ].map(([k, v]) => (
                <div key={k}><dt className="text-xs text-ink-faint">{k}</dt><dd className="tnum font-medium text-navy-900">{v}</dd></div>
              ))}
            </dl>
            <div>
              <div className="mb-2 text-xs font-semibold text-navy-900">Validaciones</div>
              <ul className="space-y-1.5">
                {r.validaciones.map((v) => (
                  <li key={v.regla} className="flex gap-2 text-xs">
                    {v.ok ? <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" aria-label="Correcto" /> : <XCircle className="h-4 w-4 shrink-0 text-bad" aria-label="Con diferencia" />}
                    <span><span className="font-medium text-navy-900">{v.regla}.</span> <span className="text-ink-soft">{v.detalle}</span></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`rounded-lg p-3 text-xs ${r.validaciones.every((v) => v.ok) ? "bg-ok-bg text-ok" : "bg-bad-bg text-bad"}`}>
              {r.validaciones.every((v) => v.ok) ? "Lista para radicar. Queda pendiente la aprobación de pago por una persona." : "Hay diferencias: la factura queda marcada para revisión antes de radicarse."}
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}

function Resumen() {
  const [texto, setTexto] = useState(EJEMPLOS_IA.reunion);
  const [r, setR] = useState<ResumenReunion | null>(null);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel titulo="Entrada · notas o transcripción">
        <label htmlFor="ia-reu" className="sr-only">Notas de la reunión</label>
        <textarea id="ia-reu" rows={11} className={area} value={texto} onChange={(e) => { setTexto(e.target.value); setR(null); }} />
        <Button className="mt-3" onClick={() => setR(resumirReunion(texto))}><Play className="h-4 w-4" aria-hidden="true" />Generar acta</Button>
      </Panel>
      <Panel titulo="Salida · acta y compromisos">
        {!r ? (
          <p className="py-10 text-center text-sm text-ink-soft">Pulsa «Generar acta».</p>
        ) : (
          <div className="space-y-5 text-sm" aria-live="polite">
            <div>
              <div className="text-xs font-semibold text-navy-900">Decisiones ({r.decisiones.length})</div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-ink-soft">{r.decisiones.map((d) => <li key={d}>{d}</li>)}{r.decisiones.length === 0 && <li>Sin decisiones registradas</li>}</ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-navy-900">Compromisos ({r.compromisos.length})</div>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[360px] text-xs">
                  <thead><tr className="text-left text-ink-faint"><th className="pb-1.5 font-medium">Responsable</th><th className="pb-1.5 font-medium">Tarea</th><th className="pb-1.5 font-medium">Fecha</th></tr></thead>
                  <tbody>
                    {r.compromisos.map((c, i) => (
                      <tr key={i} className="border-t border-line align-top">
                        <td className="py-2 pr-3 font-medium text-navy-900">{c.responsable}</td>
                        <td className="py-2 pr-3 text-ink">{c.tarea}</td>
                        <td className="py-2 text-ink-soft">{c.fecha ?? <span className="text-warn">Sin fecha</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {r.pendientes.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-navy-900">Pendientes</div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-ink-soft">{r.pendientes.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            )}
            <div className="rounded-lg bg-mist p-3 text-xs text-ink-soft">Siguiente paso del flujo: los compromisos se cargan en el tablero de actividades y se programan recordatorios.</div>
          </div>
        )}
      </Panel>
    </div>
  );
}
