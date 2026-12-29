import Link from "next/link";
import { ArrowRight, BarChart3, Bot, DatabaseZap, GraduationCap, LayoutTemplate } from "lucide-react";
import { SERVICIOS } from "@/data/servicios";

const ICONOS = { capacitaciones: GraduationCap, "diseno-web": LayoutTemplate, "automatizaciones-ia": Bot, "tableros-bi": BarChart3, "sap-datos": DatabaseZap } as const;

export function ServiciosSection({ titulo = true }: { titulo?: boolean }) {
  const servicios = SERVICIOS.filter((s) => s.id !== "plataforma");
  return (
    <section id="servicios" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-5">
        {titulo && (
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Más soluciones</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Además de la plataforma, acompañamos la transformación de tu equipo.</h2>
            <p className="mt-3 text-ink-soft">Cada línea tiene ejemplos desarrollados que puedes recorrer antes de hablar con nosotros.</p>
          </div>
        )}
        <div className={`${titulo ? "mt-12" : ""} grid gap-6 md:grid-cols-2 lg:grid-cols-3`}>
          {servicios.map((s) => {
            const Icon = ICONOS[s.id as keyof typeof ICONOS];
            return (
              <article key={s.id} className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_16px_40px_-20px_rgba(20,43,58,0.35)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">{s.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.resumen}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-navy-900">
                  {s.incluye.map((x) => (
                    <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />{x}</li>
                  ))}
                </ul>
                <Link href={s.href} className="mt-6 inline-flex items-center gap-1 pt-2 text-sm font-semibold text-navy-700 hover:text-teal-600 md:mt-auto">
                  Ver ejemplos <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
