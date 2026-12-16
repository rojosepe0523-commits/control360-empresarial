"use client";

import { CheckCircle2, Info } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

const sectores = ["Construcción", "Contratista de obra", "Ingeniería", "Consultoría", "Servicios", "Otro"];
const necesidades = [
  "Control de proyectos",
  "Control presupuestal",
  "Gestión de compras",
  "Seguimiento de actividades",
  "Indicadores y reportes",
  "Automatización de procesos",
];

type Datos = Record<"nombre" | "empresa" | "correo" | "telefono" | "sector" | "necesidad" | "comentario", string>;
const vacio: Datos = { nombre: "", empresa: "", correo: "", telefono: "", sector: "", necesidad: "", comentario: "" };

const DOMINIOS_PERSONALES = ["gmail.", "hotmail.", "outlook.", "yahoo.", "live.", "icloud."];

function validar(d: Datos): Partial<Datos> {
  const e: Partial<Datos> = {};
  if (d.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo.";
  if (d.empresa.trim().length < 2) e.empresa = "Escribe el nombre de la empresa.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo.trim())) e.correo = "Escribe un correo válido.";
  else if (DOMINIOS_PERSONALES.some((x) => d.correo.toLowerCase().includes("@" + x))) e.correo = "Usa un correo empresarial.";
  if (d.telefono && !/^[\d\s+()-]{7,20}$/.test(d.telefono)) e.telefono = "Teléfono no válido.";
  if (!d.sector) e.sector = "Selecciona un sector.";
  if (!d.necesidad) e.necesidad = "Selecciona la necesidad principal.";
  return e;
}

export function DiagnosticForm() {
  const [datos, setDatos] = useState<Datos>(vacio);
  const [errores, setErrores] = useState<Partial<Datos>>({});
  const [enviado, setEnviado] = useState<Datos | null>(null);

  const set = (k: keyof Datos) => (e: { target: { value: string } }) => setDatos((d) => ({ ...d, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validar(datos);
    setErrores(errs);
    if (Object.keys(errs).length === 0) setEnviado(datos);
  };

  if (enviado) {
    return (
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8" role="status">
        <CheckCircle2 className="h-8 w-8 text-teal-500" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-navy-900">Formulario validado correctamente</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Esta es una versión demostrativa: <strong className="text-navy-900">la solicitud no se envió ni se almacenó</strong>. Los datos
          solo existieron en este navegador y se descartan al cerrar o reiniciar el formulario.
        </p>
        <dl className="mt-5 grid gap-x-6 gap-y-2 rounded-xl bg-mist p-4 text-sm sm:grid-cols-2">
          <div><dt className="text-ink-faint">Empresa</dt><dd className="text-navy-900">{enviado.empresa}</dd></div>
          <div><dt className="text-ink-faint">Sector</dt><dd className="text-navy-900">{enviado.sector}</dd></div>
          <div className="sm:col-span-2"><dt className="text-ink-faint">Necesidad principal</dt><dd className="text-navy-900">{enviado.necesidad}</dd></div>
        </dl>
        <Button variant="secondary" className="mt-6" onClick={() => { setDatos(vacio); setEnviado(null); }}>
          Reiniciar formulario
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="mb-6 flex gap-3 rounded-xl bg-info-bg p-3 text-sm text-info">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>Formulario demostrativo: valida los datos en tu navegador, pero <strong>todavía no envía ni almacena información</strong>.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" htmlFor="f-nombre" error={errores.nombre}>
          <Input id="f-nombre" autoComplete="name" value={datos.nombre} onChange={set("nombre")} aria-invalid={!!errores.nombre} />
        </Field>
        <Field label="Empresa" htmlFor="f-empresa" error={errores.empresa}>
          <Input id="f-empresa" autoComplete="organization" value={datos.empresa} onChange={set("empresa")} aria-invalid={!!errores.empresa} />
        </Field>
        <Field label="Correo empresarial" htmlFor="f-correo" error={errores.correo}>
          <Input id="f-correo" type="email" autoComplete="email" value={datos.correo} onChange={set("correo")} aria-invalid={!!errores.correo} />
        </Field>
        <Field label="Teléfono (opcional)" htmlFor="f-tel" error={errores.telefono}>
          <Input id="f-tel" type="tel" autoComplete="tel" value={datos.telefono} onChange={set("telefono")} aria-invalid={!!errores.telefono} />
        </Field>
        <Field label="Sector" htmlFor="f-sector" error={errores.sector}>
          <Select id="f-sector" value={datos.sector} onChange={set("sector")} aria-invalid={!!errores.sector}>
            <option value="">Selecciona…</option>
            {sectores.map((s) => <option key={s}>{s}</option>)}
          </Select>
        </Field>
        <Field label="Necesidad principal" htmlFor="f-necesidad" error={errores.necesidad}>
          <Select id="f-necesidad" value={datos.necesidad} onChange={set("necesidad")} aria-invalid={!!errores.necesidad}>
            <option value="">Selecciona…</option>
            {necesidades.map((s) => <option key={s}>{s}</option>)}
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Cuéntanos brevemente tu situación (opcional)" htmlFor="f-com">
            <Textarea id="f-com" value={datos.comentario} onChange={set("comentario")} rows={3} />
          </Field>
        </div>
      </div>
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">Solicitar diagnóstico</Button>
    </form>
  );
}
