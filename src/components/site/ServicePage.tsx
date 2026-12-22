import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { buttonClass } from "@/components/ui/Button";

export function diagnosticoHref(necesidad: string) {
  return `/?necesidad=${encodeURIComponent(necesidad)}#diagnostico`;
}

/** Estructura común de las páginas de servicio: encabezado, introducción, contenido, llamado a la acción y pie. */
export function ServicePage({
  migas,
  etiqueta,
  titulo,
  descripcion,
  necesidad,
  children,
}: {
  migas: { href?: string; label: string }[];
  etiqueta: string;
  titulo: ReactNode;
  descripcion: ReactNode;
  necesidad: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-5 pb-14 pt-10">
            <nav aria-label="Ruta" className="flex flex-wrap items-center gap-1 text-xs text-ink-soft">
              <Link href="/" className="hover:text-navy-900">Inicio</Link>
              {migas.map((m) => (
                <span key={m.label} className="inline-flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  {m.href ? <Link href={m.href} className="hover:text-navy-900">{m.label}</Link> : <span className="text-navy-900">{m.label}</span>}
                </span>
              ))}
            </nav>
            <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-teal-600">{etiqueta}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl">{titulo}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{descripcion}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={diagnosticoHref(necesidad)} className={buttonClass("primary", "lg")}>
                Solicitar propuesta <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#ejemplos" className={buttonClass("secondary", "lg")}>Ver ejemplos</a>
            </div>
          </div>
        </section>
        {children}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy-900 p-8 text-white sm:p-12 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold tracking-tight">¿Quieres algo así para tu empresa?</h2>
                <p className="mt-2 text-white/70">Cuéntanos tu caso. La propuesta se ajusta a tu operación, tu equipo y tus tiempos.</p>
              </div>
              <Link href={diagnosticoHref(necesidad)} className={buttonClass("primary", "lg")}>
                Solicitar propuesta <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
