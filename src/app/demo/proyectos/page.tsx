"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/demo/AppShell";
import { EmptyState, Panel, td, th, trow } from "@/components/demo/Panel";
import { ProjectDetail } from "@/components/demo/ProjectDetail";
import { Badge, tonoProyecto } from "@/components/ui/Badge";
import { BudgetBar, Progress } from "@/components/ui/Bars";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, inputClass } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { useDemo } from "@/lib/store";
import { distribuirPresupuesto, resumenProyecto } from "@/lib/calc";
import { cop, millones, porcentaje } from "@/lib/format";
import { ESTADOS_PROYECTO } from "@/lib/types";

type Orden = "codigo" | "presupuesto" | "ejecucion" | "avance";

export default function ProyectosPage() {
  const { data, dispatch } = useDemo();
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState("");
  const [responsable, setResponsable] = useState("");
  const [orden, setOrden] = useState<Orden>("codigo");
  const [detalle, setDetalle] = useState<string | null>(null);
  const [crear, setCrear] = useState(false);

  const responsables = [...new Set(data.proyectos.map((p) => p.responsable))].sort();

  const filas = useMemo(() => {
    const t = q.trim().toLowerCase();
    const rows = data.proyectos
      .filter((p) => !estado || p.estado === estado)
      .filter((p) => !responsable || p.responsable === responsable)
      .filter((p) => !t || [p.codigo, p.nombre, p.ciudad, p.responsable, p.tipo].some((x) => x.toLowerCase().includes(t)))
      .map((p) => ({ p, r: resumenProyecto(data, p) }));
    const key: Record<Orden, (x: (typeof rows)[number]) => number | string> = {
      codigo: (x) => x.p.codigo,
      presupuesto: (x) => -x.r.actualizado,
      ejecucion: (x) => -(x.r.pctEjecucion ?? -1),
      avance: (x) => -x.p.avanceFisico,
    };
    return rows.sort((a, b) => (key[orden](a) < key[orden](b) ? -1 : key[orden](a) > key[orden](b) ? 1 : 0));
  }, [data, q, estado, responsable, orden]);

  const filtrosActivos = q || estado || responsable;

  return (
    <>
      <PageHeader
        title="Gestión de proyectos"
        description="Portafolio de proyectos con su presupuesto, ejecución financiera y avance físico."
        actions={<Button onClick={() => setCrear(true)}><Plus className="h-4 w-4" aria-hidden="true" />Nuevo proyecto</Button>}
      />

      <Panel bodyClass="p-0">
        <div className="flex flex-col gap-3 border-b border-line p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input className={`${inputClass} pl-9`} placeholder="Buscar por código, nombre, ciudad o responsable" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar proyectos" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex">
            <Select value={estado} onChange={(e) => setEstado(e.target.value)} aria-label="Filtrar por estado" className="lg:w-44">
              <option value="">Todos los estados</option>
              {ESTADOS_PROYECTO.map((e) => <option key={e}>{e}</option>)}
            </Select>
            <Select value={responsable} onChange={(e) => setResponsable(e.target.value)} aria-label="Filtrar por responsable" className="lg:w-48">
              <option value="">Todos los responsables</option>
              {responsables.map((r) => <option key={r}>{r}</option>)}
            </Select>
            <Select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} aria-label="Ordenar" className="col-span-2 sm:col-span-1 lg:w-48">
              <option value="codigo">Ordenar por código</option>
              <option value="presupuesto">Mayor presupuesto</option>
              <option value="ejecucion">Mayor ejecución</option>
              <option value="avance">Mayor avance físico</option>
            </Select>
          </div>
        </div>
        <div className="flex items-center justify-between px-5 py-2.5 text-xs text-ink-soft">
          <span>{filas.length} de {data.proyectos.length} proyectos</span>
          {filtrosActivos && <button type="button" className="font-medium text-navy-700 hover:text-teal-600" onClick={() => { setQ(""); setEstado(""); setResponsable(""); }}>Limpiar filtros</button>}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-sm">
            <thead className="bg-mist/60">
              <tr>
                <th className={th}>Código</th>
                <th className={th}>Proyecto</th>
                <th className={th}>Responsable</th>
                <th className={`${th} text-right`}>Presupuesto</th>
                <th className={`${th} text-right`}>Ejecutado</th>
                <th className={`${th} w-44`}>Uso del presupuesto</th>
                <th className={`${th} w-40`}>Avance físico</th>
                <th className={th}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filas.map(({ p, r }) => (
                <tr key={p.codigo} className={`${trow} cursor-pointer`} onClick={() => setDetalle(p.codigo)}>
                  <td className={`${td} tnum text-ink-soft`}>{p.codigo}</td>
                  <td className={td}>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setDetalle(p.codigo); }} className="text-left font-medium text-navy-900 hover:text-teal-600">{p.nombre}</button>
                    <div className="text-xs text-ink-faint">{p.ciudad} · {p.tipo}</div>
                  </td>
                  <td className={td}>{p.responsable}</td>
                  <td className={`${td} tnum text-right`} title={cop(r.actualizado)}>{millones(r.actualizado, 1)}</td>
                  <td className={`${td} tnum text-right`} title={cop(r.ejecutado)}>{millones(r.ejecutado, 1)}</td>
                  <td className={td}>
                    <BudgetBar actualizado={r.actualizado} ejecutado={r.ejecutado} comprometido={r.comprometido} />
                    <div className="tnum mt-1 text-xs text-ink-faint">{porcentaje(r.pctEjecucion)} ejecutado</div>
                  </td>
                  <td className={td}><Progress value={p.avanceFisico} label={`Avance físico ${p.codigo}`} /></td>
                  <td className={td}><Badge tono={tonoProyecto(p.estado)}>{p.estado}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filas.length === 0 && <EmptyState>No hay proyectos que coincidan con los filtros.</EmptyState>}
        </div>
      </Panel>

      <ProjectDetail codigo={detalle} onClose={() => setDetalle(null)} />
      <NuevoProyecto
        open={crear}
        onClose={() => setCrear(false)}
        onCreate={(codigo) => { setCrear(false); setDetalle(codigo); }}
        siguiente={siguienteCodigo(data.proyectos.map((p) => p.codigo))}
        crear={(p) => dispatch({ type: "addProyecto", proyecto: p })}
        rubros={data.rubros}
      />
    </>
  );
}

function siguienteCodigo(codigos: string[]) {
  const n = Math.max(2400, ...codigos.map((c) => Number(c.replace(/\D/g, "")) || 0)) + 1;
  return `HZ-${n}`;
}

function NuevoProyecto({ open, onClose, onCreate, siguiente, crear, rubros }: {
  open: boolean;
  onClose: () => void;
  onCreate: (codigo: string) => void;
  siguiente: string;
  crear: (p: import("@/lib/types").Proyecto) => void;
  rubros: string[];
}) {
  const [f, setF] = useState({ nombre: "", ciudad: "", tipo: "Vivienda", responsable: "", inicio: "2027-01-11", fin: "2027-12-17", presupuesto: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (f.nombre.trim().length < 4) errs.nombre = "Escribe un nombre descriptivo.";
    if (!f.ciudad.trim()) errs.ciudad = "Indica la ciudad.";
    if (!f.responsable.trim()) errs.responsable = "Indica el responsable.";
    const millonesV = Number(f.presupuesto.replace(/\./g, "").replace(",", "."));
    if (!Number.isFinite(millonesV) || millonesV <= 0) errs.presupuesto = "El presupuesto debe ser mayor que cero.";
    else if (millonesV > 1_000_000) errs.presupuesto = "Valor fuera de rango para la demostración.";
    if (!f.inicio || !f.fin || f.fin <= f.inicio) errs.fin = "La fecha de fin debe ser posterior al inicio.";
    setErr(errs);
    if (Object.keys(errs).length) return;
    crear({
      codigo: siguiente,
      nombre: f.nombre.trim(),
      ciudad: f.ciudad.trim(),
      tipo: f.tipo,
      responsable: f.responsable.trim(),
      fechaInicio: f.inicio,
      fechaFin: f.fin,
      estado: "Planeación",
      avanceFisico: 0,
      presupuestoInicial: distribuirPresupuesto(Math.round(millonesV * 1_000_000), rubros),
      modificaciones: [],
    });
    setF({ nombre: "", ciudad: "", tipo: "Vivienda", responsable: "", inicio: "2027-01-11", fin: "2027-12-17", presupuesto: "" });
    onCreate(siguiente);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nuevo proyecto"
      subtitle={`Se creará con el código ${siguiente} en estado Planeación`}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" form="form-proyecto">Crear proyecto</Button>
        </>
      }
    >
      <form id="form-proyecto" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Nombre del proyecto" htmlFor="np-nombre" error={err.nombre}><Input id="np-nombre" value={f.nombre} onChange={set("nombre")} /></Field>
        </div>
        <Field label="Ciudad" htmlFor="np-ciudad" error={err.ciudad}><Input id="np-ciudad" value={f.ciudad} onChange={set("ciudad")} /></Field>
        <Field label="Tipo" htmlFor="np-tipo">
          <Select id="np-tipo" value={f.tipo} onChange={set("tipo")}>
            {["Vivienda", "Industrial", "Infraestructura vial", "Institucional", "Comercial", "Servicios"].map((t) => <option key={t}>{t}</option>)}
          </Select>
        </Field>
        <Field label="Responsable (ficticio)" htmlFor="np-resp" error={err.responsable}><Input id="np-resp" value={f.responsable} onChange={set("responsable")} /></Field>
        <Field label="Presupuesto inicial (millones de COP)" htmlFor="np-pres" error={err.presupuesto} hint="Se distribuye entre rubros con porcentajes estándar de la demo.">
          <Input id="np-pres" inputMode="decimal" placeholder="Ej. 2500" value={f.presupuesto} onChange={set("presupuesto")} />
        </Field>
        <Field label="Fecha de inicio" htmlFor="np-ini"><Input id="np-ini" type="date" value={f.inicio} onChange={set("inicio")} /></Field>
        <Field label="Fecha de fin prevista" htmlFor="np-fin" error={err.fin}><Input id="np-fin" type="date" value={f.fin} onChange={set("fin")} /></Field>
      </form>
      <p className="mt-4 rounded-lg bg-mist p-3 text-xs text-ink-soft">El proyecto se guarda solo en este navegador como parte de la demostración. Puedes eliminarlo con “Restablecer datos”.</p>
    </Modal>
  );
}
