import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Autodiagnostico } from "@/components/site/Autodiagnostico";
import { AREAS, TOTAL_PREGUNTAS } from "@/lib/autodiagnostico";

export const metadata: Metadata = {
  title: "Autodiagnóstico digital",
  description: "Evalúa en 5 minutos la madurez digital y la seguridad de tu empresa y recibe recomendaciones.",
};

export default function AutodiagnosticoPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_2fr] lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Autodiagnóstico gratuito</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-navy-900">¿Qué tan digital es tu empresa?</h1>
            <p className="mt-4 text-ink-soft">{TOTAL_PREGUNTAS} preguntas, unos 5 minutos. Al final verás tu nivel de madurez, el puntaje por área y por dónde conviene empezar.</p>
            <ul className="mt-6 space-y-2 text-sm text-navy-900">
              {AREAS.map((a) => <li key={a.id} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden="true" />{a.nombre}</li>)}
            </ul>
          </div>
          <Autodiagnostico />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
