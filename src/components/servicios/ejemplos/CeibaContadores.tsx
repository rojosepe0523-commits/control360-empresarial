"use client";

import { useState, type FormEvent } from "react";
import { BookOpenCheck, Building2, CalendarClock, Calculator, FileText, Users } from "lucide-react";

/* Ejemplo de sitio corporativo para una firma FICTICIA. Ningún dato es real. */

const C = { texto: "#0F2A2E", suave: "#4F6669", acento: "#1F7A5C", claro: "#E8F3EE", linea: "#DCE6E3" };

const SERVICIOS = [
  { icon: Calculator, t: "Contabilidad mensual", d: "Registro, conciliaciones y estados financieros cada mes." },
  { icon: FileText, t: "Impuestos", d: "Preparación y presentación de declaraciones de renta, IVA y retenciones." },
  { icon: Users, t: "Nómina", d: "Liquidación, seguridad social y soportes para tu equipo." },
  { icon: Building2, t: "Constitución de empresas", d: "Acompañamiento para formalizar tu negocio desde cero." },
  { icon: BookOpenCheck, t: "Revisoría y auditoría", d: "Revisión independiente de procesos y cifras." },
  { icon: CalendarClock, t: "Asesoría para emprendedores", d: "Orden financiero básico para negocios que están creciendo." },
];

const RECORDATORIOS = [
  { mes: "Mensual", item: "Retención en la fuente", detalle: "Declaración y pago según el último dígito del NIT." },
  { mes: "Bimestral / cuatrimestral", item: "IVA", detalle: "Depende del régimen y de los ingresos del año anterior." },
  { mes: "Anual", item: "Renta personas jurídicas", detalle: "Plazos escalonados según el NIT." },
  { mes: "Anual", item: "Información exógena", detalle: "Reporte de terceros a la autoridad tributaria." },
];

const FAQ = [
  ["¿Atienden empresas fuera de la ciudad?", "Sí. La mayoría del trabajo se hace de forma virtual, con reuniones de seguimiento por videollamada."],
  ["¿Qué necesito para empezar?", "RUT, acceso a extractos bancarios y facturación electrónica. En la primera reunión revisamos el resto."],
  ["¿Cada cuánto recibo informes?", "Un informe mensual con estados financieros y una alerta de las obligaciones del mes siguiente."],
];

export function CeibaContadores() {
  const [f, setF] = useState({ nombre: "", empresa: "", servicio: SERVICIOS[0].t, mensaje: "" });
  const [ok, setOk] = useState(false);
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (f.nombre.trim() && f.empresa.trim()) setOk(true);
  };

  return (
    <div style={{ color: C.texto }} className="min-h-screen bg-white">
      <header className="border-b" style={{ borderColor: C.linea }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="flex items-center gap-2 text-lg font-semibold">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true"><circle cx="16" cy="12" r="9" fill={C.acento} /><rect x="14.5" y="17" width="3" height="11" rx="1.5" fill={C.texto} /></svg>
            Ceiba Contadores
          </span>
          <nav className="hidden gap-8 text-sm md:flex" style={{ color: C.suave }}>
            <a href="#servicios">Servicios</a><a href="#obligaciones">Obligaciones</a><a href="#preguntas">Preguntas</a>
          </nav>
          <a href="#contacto" className="rounded-md px-4 py-2 text-sm font-medium text-white" style={{ background: C.acento }}>Agendar asesoría</a>
        </div>
      </header>

      <section style={{ background: C.claro }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Tu contabilidad al día, sin sorpresas con los impuestos.</h1>
            <p className="mt-5 max-w-lg text-lg" style={{ color: C.suave }}>Acompañamos a pequeñas y medianas empresas con contabilidad, impuestos y nómina, con un informe claro cada mes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contacto" className="rounded-md px-6 py-3 text-sm font-medium text-white" style={{ background: C.texto }}>Agendar primera reunión</a>
              <a href="#servicios" className="rounded-md border bg-white px-6 py-3 text-sm font-medium" style={{ borderColor: C.linea }}>Ver servicios</a>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm" style={{ borderColor: C.linea }}>
            <div className="text-xs font-medium uppercase tracking-wider" style={{ color: C.suave }}>Informe mensual · ejemplo</div>
            {[["Ingresos", 78], ["Gastos", 52], ["Impuestos provisionados", 18]].map(([k, v]) => (
              <div key={k as string} className="mt-4">
                <div className="flex justify-between text-sm"><span>{k}</span><span className="tnum" style={{ color: C.suave }}>{v} %</span></div>
                <div className="mt-1.5 h-2 rounded-full" style={{ background: C.claro }}><div className="h-2 rounded-full" style={{ width: `${v}%`, background: C.acento }} /></div>
              </div>
            ))}
            <p className="mt-5 text-xs" style={{ color: C.suave }}>Cifras ilustrativas.</p>
          </div>
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Servicios</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3" style={{ borderColor: C.linea, background: C.linea }}>
          {SERVICIOS.map(({ icon: Icon, t, d }) => (
            <div key={t} className="bg-white p-6">
              <Icon className="h-6 w-6" style={{ color: C.acento }} aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm" style={{ color: C.suave }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="obligaciones" style={{ background: C.texto }} className="py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-semibold tracking-tight">Obligaciones que te recordamos</h2>
          <p className="mt-2 text-white/70">Ejemplo ilustrativo. Las fechas exactas dependen del NIT y del calendario oficial de cada año.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {RECORDATORIOS.map((r) => (
              <div key={r.item} className="rounded-xl border border-white/15 p-5">
                <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "#7FD1AE" }}>{r.mes}</span>
                <h3 className="mt-2 text-lg font-semibold">{r.item}</h3>
                <p className="mt-1 text-sm text-white/70">{r.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="preguntas" className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y rounded-2xl border" style={{ borderColor: C.linea }}>
          {FAQ.map(([q, a]) => (
            <details key={q} className="group px-5 py-4" style={{ borderColor: C.linea }}>
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {q}
                <span className="ml-4 text-xl transition-transform group-open:rotate-45" style={{ color: C.acento }}>+</span>
              </summary>
              <p className="mt-3 text-sm" style={{ color: C.suave }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contacto" style={{ background: C.claro }} className="py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Agenda tu primera reunión</h2>
            <p className="mt-3" style={{ color: C.suave }}>Cuéntanos qué necesitas y te proponemos un plan de trabajo.</p>
          </div>
          {ok ? (
            <div className="rounded-2xl bg-white p-8" role="status">
              <h3 className="text-xl font-semibold">Gracias, {f.nombre.split(" ")[0]}.</h3>
              <p className="mt-2" style={{ color: C.suave }}>Recibimos tu interés en «{f.servicio}» para {f.empresa}.</p>
              <p className="mt-4 text-xs" style={{ color: C.suave }}>Ejemplo de diseño: este formulario no envía datos.</p>
            </div>
          ) : (
            <form onSubmit={enviar} className="grid gap-4 rounded-2xl bg-white p-8">
              {(["nombre", "empresa"] as const).map((k) => (
                <label key={k} className="text-sm capitalize">{k}
                  <input required value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 h-11 w-full rounded-md border px-3" style={{ borderColor: C.linea }} />
                </label>
              ))}
              <label className="text-sm">Servicio de interés
                <select value={f.servicio} onChange={(e) => setF({ ...f, servicio: e.target.value })} className="mt-1 h-11 w-full rounded-md border bg-white px-3" style={{ borderColor: C.linea }}>
                  {SERVICIOS.map((s) => <option key={s.t}>{s.t}</option>)}
                </select>
              </label>
              <label className="text-sm">Mensaje (opcional)
                <textarea value={f.mensaje} onChange={(e) => setF({ ...f, mensaje: e.target.value })} rows={3} className="mt-1 w-full rounded-md border px-3 py-2" style={{ borderColor: C.linea }} />
              </label>
              <button type="submit" className="h-12 rounded-md text-sm font-medium text-white" style={{ background: C.acento }}>Enviar solicitud</button>
            </form>
          )}
        </div>
      </section>

      <footer className="px-5 py-8 text-center text-xs" style={{ color: C.suave }}>
        Ceiba Contadores es una firma ficticia creada como ejemplo de diseño por Control360.
      </footer>
    </div>
  );
}
