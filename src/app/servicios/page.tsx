import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import { ServicePage } from "@/components/site/ServicePage";
import { ServiciosSection } from "@/components/site/ServiciosSection";
import { BannerAutodiagnostico } from "@/components/site/BannerAutodiagnostico";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Plataforma Control360, capacitaciones, diseño de páginas web y automatizaciones con IA.",
};

export default function ServiciosPage() {
  return (
    <ServicePage
      migas={[{ label: "Servicios" }]}
      etiqueta="Portafolio de soluciones"
      titulo="Tecnología que se nota en la operación, no solo en la presentación."
      descripcion="Una plataforma para controlar proyectos y presupuestos, y tres líneas de servicio para que tu equipo trabaje con mejores herramientas: capacitación, sitios web y automatización con IA."
      necesidad="Control de proyectos"
    >
      <div id="ejemplos" className="scroll-mt-16">
        <section className="pt-20">
          <div className="mx-auto max-w-6xl px-5">
            <Link
              href="/demo"
              className="group flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_16px_40px_-20px_rgba(20,43,58,0.35)] sm:flex-row sm:items-center sm:p-8"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-500">
                <LayoutDashboard className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-navy-900">Plataforma Control360</h2>
                <p className="mt-1 text-sm text-ink-soft">Dashboard gerencial, proyectos, control presupuestal, compras, actividades y reportes. Recorre la demostración con una constructora ficticia.</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-teal-600">
                Abrir demostración <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
        <ServiciosSection titulo={false} />
        <BannerAutodiagnostico />
      </div>
    </ServicePage>
  );
}
