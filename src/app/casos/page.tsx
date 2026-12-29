import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CASOS } from "@/data/perfil";

export const metadata: Metadata = {
  title: "Casos reales",
  description: "Proyectos reales de tableros, aplicaciones de campo, automatizaciones con IA y portales internos, descritos de forma anónima.",
};

const TONO: Record<string, string> = {
  "En producción": "bg-ok-bg text-ok",
  "Fase 1 completada": "bg-info-bg text-info",
  "En validación": "bg-warn-bg text-warn",
};

export default function CasosPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Casos reales</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">Proyectos construidos y en marcha en empresas reales.</h1>
            <p className="mt-5 max-w-2xl text-lg text-ink-soft">
              A diferencia de la demostración, estos son proyectos reales. Por confidencialidad no se nombran las empresas ni se muestran sus datos.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs text-ink-soft">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Información anonimizada · sin cifras que no estén verificadas
            </p>
            <nav className="mt-8 flex flex-wrap gap-2" aria-label="Casos">
              {CASOS.map((c) => (
                <a key={c.id} href={`#${c.id}`} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy-900 hover:border-teal-500">{c.titulo}</a>
              ))}
            </nav>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-10 px-5 py-16">
          {CASOS.map((c, i) => (
            <article key={c.id} id={c.id} className="scroll-mt-20 rounded-3xl border border-line bg-white p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="tnum font-semibold text-ink-faint">CASO {String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink-soft">{c.sector}</span>
                <span className={`rounded-full px-2.5 py-0.5 font-medium ${TONO[c.estado]}`}>{c.estado}</span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">{c.titulo}</h2>
              <div className="mt-8 grid gap-8 lg:grid-cols-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">El problema</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900">{c.problema}</p>
                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink-faint">Tecnologías</h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {c.tecnologias.map((t) => <li key={t} className="rounded-full bg-mist px-2.5 py-1 text-xs text-ink-soft">{t}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Lo que se construyó</h3>
                  <ol className="mt-2 space-y-2">
                    {c.solucion.map((s, j) => (
                      <li key={s} className="flex gap-3 text-sm text-navy-900">
                        <span className="tnum mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-semibold text-teal-600">{j + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-2xl bg-mist p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Resultado</h3>
                  <ul className="mt-3 space-y-2.5">
                    {c.resultado.map((r) => (
                      <li key={r} className="flex gap-2 text-sm text-navy-900"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />{r}</li>
                    ))}
                  </ul>
                  <Link href={c.servicio} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-teal-600">
                    Ver el servicio relacionado <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
