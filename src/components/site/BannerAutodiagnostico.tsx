import Link from "next/link";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

export function BannerAutodiagnostico() {
  return (
    <section className="pb-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-teal-500/30 bg-teal-50 p-8 sm:flex-row sm:items-center sm:p-10">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500 text-white"><ClipboardCheck className="h-6 w-6" aria-hidden="true" /></span>
          <div className="flex-1">
            <h2 className="text-xl font-semibold tracking-tight text-navy-900">¿No sabes por dónde empezar?</h2>
            <p className="mt-1 text-sm text-ink-soft">Haz el autodiagnóstico gratuito de 5 minutos y recibe tu nivel de madurez digital y de seguridad, con recomendaciones.</p>
          </div>
          <Link href="/autodiagnostico" className={buttonClass("primary", "lg")}>Hacer autodiagnóstico <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
