import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { buttonClass } from "@/components/ui/Button";
import { CASOS, PERFIL } from "@/data/perfil";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Roberto José Serrano Pérez — Ingeniero de Sistemas, especialista en gestión de proyectos, SAP, BI y automatización con IA.",
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export default function SobreMiPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[auto_1fr] md:py-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PERFIL.foto} alt={`Foto de ${PERFIL.nombre}`} width={176} height={176} className="h-36 w-36 rounded-full border-4 border-white bg-white object-cover shadow-[0_24px_60px_-24px_rgba(20,43,58,0.6)] md:h-44 md:w-44" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Sobre mí</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">{PERFIL.nombre}</h1>
              <p className="mt-2 text-lg text-ink-soft">{PERFIL.titulo}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden="true" />{PERFIL.ubicacion}</span>
                <a href={PERFIL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-navy-700 hover:text-teal-600">LinkedIn</a>
                <a href={PERFIL.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-navy-900"><GitHubIcon />GitHub</a>
                <a href={`mailto:${PERFIL.correo}`} className="inline-flex items-center gap-1.5 hover:text-navy-900"><Mail className="h-4 w-4" aria-hidden="true" />{PERFIL.correo}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-navy-900">
              <p>{PERFIL.resumen}</p>
              <p className="text-ink-soft">{PERFIL.enfoque}</p>
            </div>
            <div className="rounded-2xl bg-navy-900 p-6 text-white">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-500">Logros</h2>
              <ul className="mt-4 space-y-4">
                {PERFIL.logros.map((l) => (
                  <li key={l} className="border-l-2 border-teal-500 pl-4 text-sm leading-relaxed text-white/85">{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Competencias</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PERFIL.competencias.map((c) => (
                <div key={c.area} className="rounded-2xl border border-line bg-white p-5">
                  <h3 className="font-semibold text-navy-900">{c.area}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {c.items.map((i) => <li key={i} className="rounded-full bg-mist px-2.5 py-1 text-xs text-ink-soft">{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Trayectoria</h2>
              <ol className="mt-8 space-y-6 border-l-2 border-line pl-6">
                {PERFIL.trayectoria.map((t) => (
                  <li key={t.rol} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-teal-500 bg-white" aria-hidden="true" />
                    <div className="text-xs font-medium text-teal-600">{t.periodo} · {t.sector}</div>
                    <h3 className="mt-1 font-semibold text-navy-900">{t.rol}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{t.detalle}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Formación complementaria</h2>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                {PERFIL.certificaciones.map((c) => (
                  <li key={c} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-navy-900">
                    <Award className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line p-8 sm:p-10 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Mira lo que he construido</h2>
                <p className="mt-1 text-ink-soft">{CASOS.length} casos reales, descritos sin datos confidenciales de las empresas.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/casos" className={buttonClass("primary", "lg")}>Ver casos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href="/#diagnostico" className={buttonClass("secondary", "lg")}>Hablemos</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
