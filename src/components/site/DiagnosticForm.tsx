"use client";

import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { WEB3FORMS_ENDPOINT, WEB3FORMS_KEY, formularioConfigurado } from "@/lib/contacto";

const sectores = ["Construcción", "Contratista de obra", "Ingeniería", "Consultoría", "Servicios", "Otro"];
const necesidades = [
  "Control de proyectos",
  "Control presupuestal",
  "Gestión de compras",
  "Seguimiento de actividades",
  "Indicadores y reportes",
  "Automatización de procesos",
  "Capacitación",
  "Diseño de página web",
  "Automatización con IA",
  "Consultoría SAP o datos",
  "Consulta sobre mis datos personales",
];

type Campo = "nombre" | "empresa" | "correo" | "telefono" | "sector" | "necesidad" | "comentario";
type Datos = Record<Campo, string> & { autoriza: boolean };
const vacio: Datos = { nombre: "", empresa: "", correo: "", telefono: "", sector: "", necesidad: "", comentario: "", autoriza: false };

type Errores = Partial<Record<Campo | "autoriza", string>>;

function validar(d: Datos): Errores {
  const e: Errores = {};
  if (d.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo.";
  if (d.empresa.trim().length < 2) e.empresa = "Escribe el nombre de la empresa.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo.trim())) e.correo = "Escribe un correo válido.";
  if (d.telefono && !/^[\d\s+()-]{7,20}$/.test(d.telefono)) e.telefono = "Teléfono no válido.";
  if (!d.sector) e.sector = "Selecciona un sector.";
  if (!d.necesidad) e.necesidad = "Selecciona la necesidad principal.";
  if (d.comentario.length > 2000) e.comentario = "Máximo 2.000 caracteres.";
  if (!d.autoriza) e.autoriza = "Debes autorizar el uso de tus datos para que podamos contactarte.";
  return e;
}

type Estado = { tipo: "editando" } | { tipo: "enviando" } | { tipo: "enviado"; datos: Datos } | { tipo: "error"; mensaje: string };

export function DiagnosticForm() {
  const [datos, setDatos] = useState<Datos>(vacio);
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<Estado>({ tipo: "editando" });
  const [trampa, setTrampa] = useState(false); // campo oculto anti-spam

  // Preselecciona la necesidad cuando se llega desde una página de servicio (/?necesidad=...#diagnostico)
  useEffect(() => {
    try {
      const n = new URLSearchParams(window.location.search).get("necesidad");
      if (n && necesidades.includes(n)) setDatos((d) => ({ ...d, necesidad: n }));
    } catch {
      /* sin parámetros */
    }
  }, []);

  const set = (k: Campo) => (e: { target: { value: string } }) => setDatos((d) => ({ ...d, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (estado.tipo === "enviando") return;
    const errs = validar(datos);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;
    if (!formularioConfigurado()) {
      setEstado({ tipo: "error", mensaje: "El canal de contacto todavía no está configurado en este sitio. Inténtalo más tarde." });
      return;
    }
    setEstado({ tipo: "enviando" });
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Solicitud de diagnóstico Control360 — ${datos.empresa.trim()}`,
          from_name: "Control360 Empresarial",
          replyto: datos.correo.trim(),
          botcheck: trampa,
          Nombre: datos.nombre.trim(),
          Empresa: datos.empresa.trim(),
          "Correo empresarial": datos.correo.trim(),
          Teléfono: datos.telefono.trim() || "No indicado",
          Sector: datos.sector,
          "Necesidad principal": datos.necesidad,
          Comentario: datos.comentario.trim() || "Sin comentarios",
          "Autorización de datos": "Sí, autorizó el uso de sus datos para ser contactado sobre esta solicitud",
          Origen: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !json?.success) throw new Error(json?.message || `Error ${res.status}`);
      setEstado({ tipo: "enviado", datos });
    } catch {
      setEstado({
        tipo: "error",
        mensaje: "No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo en unos minutos.",
      });
    }
  };

  if (estado.tipo === "enviado") {
    const d = estado.datos;
    return (
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8" role="status">
        <CheckCircle2 className="h-8 w-8 text-teal-500" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-navy-900">Recibimos tu solicitud</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Gracias, {d.nombre.split(" ")[0]}. Te contactaremos al correo <strong className="text-navy-900">{d.correo}</strong> para coordinar el diagnóstico.
        </p>
        <dl className="mt-5 grid gap-x-6 gap-y-2 rounded-xl bg-mist p-4 text-sm sm:grid-cols-2">
          <div><dt className="text-ink-faint">Empresa</dt><dd className="text-navy-900">{d.empresa}</dd></div>
          <div><dt className="text-ink-faint">Sector</dt><dd className="text-navy-900">{d.sector}</dd></div>
          <div className="sm:col-span-2"><dt className="text-ink-faint">Necesidad principal</dt><dd className="text-navy-900">{d.necesidad}</dd></div>
        </dl>
        <Button variant="secondary" className="mt-6" onClick={() => { setDatos(vacio); setEstado({ tipo: "editando" }); }}>
          Enviar otra solicitud
        </Button>
      </div>
    );
  }

  const enviando = estado.tipo === "enviando";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8" aria-busy={enviando}>
      {estado.tipo === "error" && (
        <div className="mb-6 flex gap-3 rounded-xl bg-bad-bg p-3 text-sm text-bad" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{estado.mensaje}</p>
        </div>
      )}
      <fieldset disabled={enviando} className="grid gap-4 sm:grid-cols-2">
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
          <Field label="Cuéntanos brevemente tu situación (opcional)" htmlFor="f-com" error={errores.comentario}>
            <Textarea id="f-com" value={datos.comentario} onChange={set("comentario")} rows={3} maxLength={2000} />
          </Field>
        </div>
        {/* Campo trampa: invisible para personas; los bots suelen marcarlo */}
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" checked={trampa} onChange={(e) => setTrampa(e.target.checked)} aria-hidden="true" />
        <div className="sm:col-span-2">
          <label htmlFor="f-autoriza" className="flex items-start gap-3 text-sm text-ink-soft">
            <input
              id="f-autoriza"
              type="checkbox"
              checked={datos.autoriza}
              onChange={(e) => setDatos((d) => ({ ...d, autoriza: e.target.checked }))}
              className="mt-0.5 h-4 w-4 shrink-0 accent-teal-600"
              aria-invalid={!!errores.autoriza}
            />
            <span>Autorizo el tratamiento de mis datos para ser contactado sobre esta solicitud, según la <a href="/politica-de-datos" target="_blank" rel="noopener" className="font-medium text-navy-700 underline underline-offset-2">política de tratamiento de datos</a>.</span>
          </label>
          {errores.autoriza && <p className="mt-1.5 text-xs text-bad">{errores.autoriza}</p>}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={enviando}>
          {enviando ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Enviando…</> : "Solicitar diagnóstico"}
        </Button>
        <p className="flex items-center gap-1.5 text-xs text-ink-faint">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Tus datos solo se usan para responder esta solicitud.
        </p>
      </div>
    </form>
  );
}
