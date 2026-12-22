import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ServicePage } from "@/components/site/ServicePage";
import { DemosIA } from "@/components/servicios/DemosIA";
import { CASOS_IA } from "@/data/servicios";

export const metadata: Metadata = {
  title: "Automatizaciones con IA",
  description: "Clasificación de solicitudes, lectura de facturas, actas automáticas y asistentes de compras con validación presupuestal.",
};

const principios = [
  { t: "Reglas claras", d: "La IA trabaja con categorías, formatos y límites que define la empresa." },
  { t: "Revisión humana", d: "Pagos, aprobaciones y casos dudosos siempre pasan por una persona." },
  { t: "Trazabilidad", d: "Cada acción queda registrada: qué entró, qué se decidió y quién lo aprobó." },
  { t: "Datos protegidos", d: "Se definen qué datos pueden procesarse y con qué proveedor, antes de construir." },
];

export default function AutomatizacionesPage() {
  return (
    <ServicePage
      migas={[{ href: "/servicios", label: "Servicios" }, { label: "Automatizaciones con IA" }]}
      etiqueta="Automatizaciones con IA"
      titulo="Menos copiar y pegar. Más tiempo para decidir."
      descripcion="Flujos que leen correos, documentos y notas, extraen la información importante y la llevan al sistema correcto, con validaciones y aprobación humana donde importa."
      necesidad="Automatización con IA"
    >
      <section id="ejemplos" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Pruébalo</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Tres automatizaciones que puedes probar aquí mismo</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">Cambia los textos de entrada y observa el resultado. Son ejemplos con datos ficticios.</p>
          <div className="mt-10"><DemosIA /></div>
        </div>
      </section>

      <section className="border-y border-line bg-mist py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Casos de uso</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {CASOS_IA.map((c) => (
              <article key={c.id} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-navy-900">{c.titulo}</h3>
                <p className="mt-2 text-sm text-ink-soft"><span className="font-medium text-navy-900">Problema: </span>{c.problema}</p>
                <ol className="mt-5 space-y-2">
                  {c.flujo.map((paso, i) => (
                    <li key={paso} className="flex items-start gap-3 text-sm">
                      <span className="tnum mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-semibold text-teal-600">{i + 1}</span>
                      <span className="text-navy-900">{paso}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 grid gap-4 border-t border-line pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <div className="font-semibold text-navy-900">Herramientas</div>
                    <ul className="mt-1.5 space-y-1 text-ink-soft">{c.herramientas.map((h) => <li key={h}>{h}</li>)}</ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 font-semibold text-navy-900"><ShieldCheck className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />Controles</div>
                    <ul className="mt-1.5 space-y-1 text-ink-soft">{c.controles.map((h) => <li key={h}>{h}</li>)}</ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Cómo diseñamos cada automatización</h2>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {principios.map((p) => (
              <div key={p.t} className="bg-white p-6">
                <dt className="font-semibold text-navy-900">{p.t}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </ServicePage>
  );
}
