"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AlertTriangle, Info, Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/demo/AppShell";
import { EmptyState, Panel, td, th, trow } from "@/components/demo/Panel";
import { Badge, tonoCompra } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea, inputClass } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { useDemo } from "@/lib/store";
import { TRANSICIONES_COMPRA, resumenRubro, saldoParaCompra, validarTransicion } from "@/lib/calc";
import { cop, fecha, millones } from "@/lib/format";
import { ESTADOS_COMPRA, type SolicitudCompra } from "@/lib/types";

export default function ComprasPage() {
  const { data } = useDemo();
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState("");
  const [proyecto, setProyecto] = useState("");
  const [abierta, setAbierta] = useState<string | null>(null);
  const [nueva, setNueva] = useState(false);

  const filas = useMemo(() => {
    const t = q.trim().toLowerCase();
    return data.compras
      .filter((c) => !estado || c.estado === estado)
      .filter((c) => !proyecto || c.proyecto === proyecto)
      .filter((c) => !t || [c.numero, c.descripcion, c.solicitante, c.rubro].some((x) => x.toLowerCase().includes(t)))
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero.localeCompare(a.numero));
  }, [data.compras, q, estado, proyecto]);

  const resumenEstados = ESTADOS_COMPRA.map((e) => {
    const xs = data.compras.filter((c) => c.estado === e);
    return { estado: e, n: xs.length, valor: xs.reduce((a, c) => a + c.valor, 0) };
  });

  return (
    <>
      <PageHeader
        title="Gestión de compras"
        description="Solicitudes de compra con flujo de estados. La aprobación verifica el saldo disponible del rubro antes de comprometer el presupuesto."
        actions={<Button onClick={() => setNueva(true)}><Plus className="h-4 w-4" aria-hidden="true" />Nueva solicitud</Button>}
      />

      <div className="mb-4 flex gap-2 rounded-lg border border-info/15 bg-info-bg px-4 py-3 text-sm text-info">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>Flujo simulado: los cambios de estado se registran solo en esta demostración. No hay aprobaciones reales, notificaciones ni integración con proveedores.</p>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5" role="group" aria-label="Filtrar por estado">
        {resumenEstados.map((s) => (
          <button
            key={s.estado}
            type="button"
            onClick={() => setEstado(estado === s.estado ? "" : s.estado)}
            aria-pressed={estado === s.estado}
            className={`bg-white px-4 py-3 text-left transition-colors hover:bg-mist ${estado === s.estado ? "ring-2 ring-inset ring-teal-500" : ""}`}
          >
            <Badge tono={tonoCompra(s.estado)}>{s.estado}</Badge>
            <div className="tnum mt-2 text-xl font-semibold text-navy-900">{s.n}</div>
            <div className="tnum text-xs text-ink-faint">{millones(s.valor, 1)}</div>
          </button>
        ))}
      </div>

      <Panel className="mt-6" bodyClass="p-0">
        <div className="flex flex-col gap-3 border-b border-line p-4 lg:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input className={`${inputClass} pl-9`} placeholder="Buscar por número, descripción, solicitante o rubro" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar solicitudes" />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:flex">
            <Select value={estado} onChange={(e) => setEstado(e.target.value)} aria-label="Filtrar por estado" className="lg:w-52">
              <option value="">Todos los estados</option>
              {ESTADOS_COMPRA.map((e) => <option key={e}>{e}</option>)}
            </Select>
            <Select value={proyecto} onChange={(e) => setProyecto(e.target.value)} aria-label="Filtrar por proyecto" className="lg:w-44">
              <option value="">Todos los proyectos</option>
              {data.proyectos.map((p) => <option key={p.codigo} value={p.codigo}>{p.codigo}</option>)}
            </Select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-mist/60">
              <tr>
                <th className={th}>Número</th>
                <th className={th}>Proyecto</th>
                <th className={th}>Descripción</th>
                <th className={th}>Solicitante</th>
                <th className={`${th} text-right`}>Valor</th>
                <th className={th}>Fecha</th>
                <th className={th}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((c) => (
                <tr key={c.numero} className={`${trow} cursor-pointer`} onClick={() => setAbierta(c.numero)}>
                  <td className={td}>
                    <button type="button" className="tnum font-medium text-navy-900 hover:text-teal-600" onClick={(e) => { e.stopPropagation(); setAbierta(c.numero); }}>{c.numero}</button>
                  </td>
                  <td className={`${td} tnum text-ink-soft`}>{c.proyecto}</td>
                  <td className={td}>
                    <div className="max-w-xs truncate text-navy-900">{c.descripcion}</div>
                    <div className="text-xs text-ink-faint">{c.rubro}</div>
                  </td>
                  <td className={td}>{c.solicitante}</td>
                  <td className={`${td} tnum text-right font-medium`} title={cop(c.valor)}>{millones(c.valor, 1)}</td>
                  <td className={`${td} tnum whitespace-nowrap`}>{fecha(c.fecha)}</td>
                  <td className={td}><Badge tono={tonoCompra(c.estado)}>{c.estado}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filas.length === 0 && <EmptyState>No hay solicitudes que coincidan con los filtros.</EmptyState>}
        </div>
      </Panel>

      <DetalleCompra numero={abierta} onClose={() => setAbierta(null)} />
      <NuevaSolicitud open={nueva} onClose={() => setNueva(false)} onCreada={(n) => { setNueva(false); setAbierta(n); }} />
    </>
  );
}

function DetalleCompra({ numero, onClose }: { numero: string | null; onClose: () => void }) {
  const { data, dispatch } = useDemo();
  const [nota, setNota] = useState("");
  const c = data.compras.find((x) => x.numero === numero);
  if (!c) return null;
  const p = data.proyectos.find((x) => x.codigo === c.proyecto);
  const rubro = p ? resumenRubro(data, p, c.rubro) : null;
  const saldo = saldoParaCompra(data, c);
  const acciones = TRANSICIONES_COMPRA[c.estado] ?? [];

  const ejecutar = (destino: string, etiqueta: string) => {
    dispatch({ type: "cambiarEstadoCompra", numero: c.numero, estado: destino, nota: nota.trim() || `${etiqueta} (simulado)` });
    setNota("");
  };

  return (
    <Modal
      open
      onClose={() => { setNota(""); onClose(); }}
      size="lg"
      title={`Solicitud ${c.numero}`}
      subtitle={<span className="inline-flex items-center gap-2">{c.proyecto} · {p?.nombre} <Badge tono={tonoCompra(c.estado)}>{c.estado}</Badge></span>}
      footer={
        acciones.length ? (
          acciones.map((a) => {
            const v = validarTransicion(data, c, a.a);
            return (
              <Button
                key={a.a}
                variant={a.a === "Rechazada" ? "danger" : "primary"}
                disabled={!v.ok}
                title={v.ok ? undefined : v.motivo}
                onClick={() => ejecutar(a.a, a.etiqueta)}
              >
                {a.etiqueta}
              </Button>
            );
          })
        ) : (
          <span className="text-sm text-ink-soft">Solicitud cerrada: no tiene acciones disponibles.</span>
        )
      }
    >
      <p className="text-[15px] font-medium text-navy-900">{c.descripcion}</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
        <div><dt className="text-ink-faint">Valor</dt><dd className="tnum font-semibold text-navy-900">{cop(c.valor)}</dd></div>
        <div><dt className="text-ink-faint">Rubro</dt><dd className="text-navy-900">{c.rubro}</dd></div>
        <div><dt className="text-ink-faint">Solicitante</dt><dd className="text-navy-900">{c.solicitante}</dd></div>
        <div><dt className="text-ink-faint">Fecha</dt><dd className="text-navy-900">{fecha(c.fecha)}</dd></div>
      </dl>

      {rubro && (
        <div className="mt-5 rounded-lg border border-line p-4 text-sm">
          <div className="mb-2 font-medium text-navy-900">Impacto en el rubro {c.rubro} ({c.proyecto})</div>
          <div className="grid grid-cols-3 gap-3">
            <div><div className="text-xs text-ink-faint">Actualizado</div><div className="tnum text-navy-900">{millones(rubro.actualizado, 1)}</div></div>
            <div><div className="text-xs text-ink-faint">Saldo disponible</div><div className={`tnum font-medium ${rubro.saldo < 0 ? "text-bad" : "text-navy-900"}`}>{millones(rubro.saldo, 1)}</div></div>
            {c.estado === "Pendiente de aprobación" && saldo !== null && (
              <div><div className="text-xs text-ink-faint">Saldo si se aprueba</div><div className={`tnum font-medium ${saldo - c.valor < 0 ? "text-bad" : "text-ok"}`}>{millones(saldo - c.valor, 1)}</div></div>
            )}
          </div>
          {c.estado === "Pendiente de aprobación" && !validarTransicion(data, c, "Aprobada").ok && (
            <div className="mt-3 flex gap-2 rounded-md bg-bad-bg p-2.5 text-xs text-bad" role="alert">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {validarTransicion(data, c, "Aprobada").motivo}. Puede rechazarse o solicitar una modificación presupuestal.
            </div>
          )}
          <p className="mt-3 text-xs text-ink-faint">Al aprobar, el valor pasa a <strong>comprometido</strong>; al registrar como ejecutada, pasa a <strong>ejecutado</strong>.</p>
        </div>
      )}

      {acciones.length > 0 && (
        <div className="mt-5">
          <Field label="Observación para el historial (opcional)" htmlFor="nota-compra">
            <Textarea id="nota-compra" rows={2} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Ej. Se revisó la cotización" />
          </Field>
        </div>
      )}

      <h3 className="mt-6 text-sm font-semibold text-navy-900">Historial</h3>
      <ol className="mt-3 space-y-0">
        {c.historial.map((h, i) => (
          <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
            {i < c.historial.length - 1 && <span className="absolute left-[5px] top-4 h-full w-px bg-line-strong" aria-hidden="true" />}
            <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 border-teal-500 bg-white" aria-hidden="true" />
            <div className="text-sm">
              <div className="text-navy-900"><span className="font-medium">{h.estado}</span> · {h.usuario}</div>
              <div className="text-xs text-ink-faint">{fecha(h.fecha)}{h.nota ? ` — ${h.nota}` : ""}</div>
            </div>
          </li>
        ))}
      </ol>
    </Modal>
  );
}

function NuevaSolicitud({ open, onClose, onCreada }: { open: boolean; onClose: () => void; onCreada: (numero: string) => void }) {
  const { data, dispatch } = useDemo();
  const vacio = { proyecto: "", rubro: data.rubros[0], descripcion: "", valor: "", solicitante: "" };
  const [f, setF] = useState(vacio);
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const activos = data.proyectos.filter((p) => p.estado !== "Finalizado");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!f.proyecto) errs.proyecto = "Selecciona un proyecto.";
    if (f.descripcion.trim().length < 5) errs.descripcion = "Describe lo que se necesita comprar.";
    if (!f.solicitante.trim()) errs.solicitante = "Indica el solicitante.";
    const v = Number(f.valor.replace(/\./g, "").replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) errs.valor = "El valor debe ser mayor que cero.";
    setErr(errs);
    if (Object.keys(errs).length) return;
    const n = Math.max(0, ...data.compras.map((c) => Number(c.numero.replace(/\D/g, "")) || 0)) + 1;
    const numero = `SC-${String(n).padStart(4, "0")}`;
    const compra: SolicitudCompra = {
      numero,
      proyecto: f.proyecto,
      rubro: f.rubro,
      solicitante: f.solicitante.trim(),
      descripcion: f.descripcion.trim(),
      valor: Math.round(v * 1_000_000),
      fecha: data.fechaCorte,
      estado: "Borrador",
      historial: [{ fecha: data.fechaCorte, estado: "Borrador", usuario: f.solicitante.trim(), nota: "Solicitud creada en la demostración" }],
    };
    dispatch({ type: "addCompra", compra });
    setF(vacio);
    onCreada(numero);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nueva solicitud de compra"
      subtitle="Se crea en estado Borrador"
      footer={<><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button type="submit" form="form-compra">Crear solicitud</Button></>}
    >
      <form id="form-compra" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Field label="Proyecto" htmlFor="nc-proy" error={err.proyecto}>
          <Select id="nc-proy" value={f.proyecto} onChange={set("proyecto")}>
            <option value="">Selecciona…</option>
            {activos.map((p) => <option key={p.codigo} value={p.codigo}>{p.codigo} · {p.nombre}</option>)}
          </Select>
        </Field>
        <Field label="Rubro" htmlFor="nc-rubro">
          <Select id="nc-rubro" value={f.rubro} onChange={set("rubro")}>
            {data.rubros.map((r) => <option key={r}>{r}</option>)}
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Descripción" htmlFor="nc-desc" error={err.descripcion}><Input id="nc-desc" value={f.descripcion} onChange={set("descripcion")} /></Field>
        </div>
        <Field label="Valor (millones de COP)" htmlFor="nc-valor" error={err.valor}><Input id="nc-valor" inputMode="decimal" placeholder="Ej. 25,5" value={f.valor} onChange={set("valor")} /></Field>
        <Field label="Solicitante (ficticio)" htmlFor="nc-sol" error={err.solicitante}><Input id="nc-sol" value={f.solicitante} onChange={set("solicitante")} /></Field>
      </form>
    </Modal>
  );
}
