import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Gauge, MonitorSmartphone, MousePointerClick, Search } from "lucide-react";
import { ServicePage } from "@/components/site/ServicePage";
import { EJEMPLOS_WEB, PAQUETES_WEB } from "@/data/servicios";

export const metadata: Metadata = {
  title: "Diseño de páginas web",
  description: "Landing pages, sitios corporativos y sitios con automatización de solicitudes. Ejemplos funcionales.",
};

const incluidos = [
  { icon: MonitorSmartphone, t: "Adaptado a celular", d: "Se diseña primero para la pantalla donde más te van a visitar." },
  { icon: Gauge, t: "Carga rápida", d: "Sitios estáticos publicados en una red global, sin servidores que mantener." },
  { icon: MousePointerClick, t: "Pensado para convertir", d: "Cada página lleva a una acción: escribir, cotizar o reservar." },
  { icon: Search, t: "Base para buscadores", d: "Títulos, descripciones y vista previa al compartir por WhatsApp o redes." },
];

const proceso = ["Reunión de objetivos y contenido", "Propuesta visual de la página principal", "Desarrollo y ajustes", "Publicación, dominio y entrega"];

export default function DisenoWebPage() {
  return (
    <ServicePage
      migas={[{ href: "/servicios", label: "Servicios" }, { label: "Diseño de páginas web" }]}
      etiqueta="Diseño de páginas web"
      titulo="Páginas web que trabajan para tu negocio."
      descripcion="Diseño propio, adaptado a celular y conectado a tu correo o a tus procesos. Recorre los ejemplos: son sitios completos y navegables."
      necesidad="Diseño de página web"
    >
      <section id="ejemplos" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Ejemplos desarrollados</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Tres negocios, tres estilos.</h2>
            </div>
            <p className="max-w-sm text-sm text-ink-soft">Los negocios son ficticios. Los sitios funcionan: menús, formularios, filtros y cotizador.</p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {EJEMPLOS_WEB.map((e) => (
              <Link key={e.slug} href={`/servicios/diseno-web/${e.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line" style={{ background: e.colores.fondo }}>
                  <iframe
                    src={`/servicios/diseno-web/${e.slug}/`}
                    title={`Vista previa de ${e.negocio}`}
                    loading="lazy"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 h-[300%] w-[300%] origin-top-left scale-[0.3333] border-0"
                  />
                  <span className="absolute inset-0 bg-navy-950/0 transition-colors group-hover:bg-navy-950/10" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-navy-900">{e.negocio}</h3>
                    <p className="text-xs text-ink-soft">{e.tipo} · {e.sector}</p>
                    <p className="mt-2 text-sm text-ink-soft">{e.descripcion}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-faint transition-colors group-hover:text-teal-600" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-line bg-mist p-6 text-sm text-ink-soft">
            <strong className="text-navy-900">Este mismo sitio también es un ejemplo:</strong> Control360 está construido con Next.js y Tailwind, publicado en Cloudflare Pages y su formulario de diagnóstico envía las solicitudes por correo.
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-mist py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Tipos de proyecto</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PAQUETES_WEB.map((p, i) => (
              <div key={p.nombre} className={`flex flex-col rounded-2xl border bg-white p-6 ${i === 1 ? "border-teal-500 ring-1 ring-teal-500" : "border-line"}`}>
                <h3 className="text-lg font-semibold text-navy-900">{p.nombre}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.ideal}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {p.incluye.map((x) => (
                    <li key={x} className="flex gap-2 text-navy-900"><Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />{x}</li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-4 text-xs text-ink-soft md:mt-auto">Tiempo estimado: <span className="font-medium text-navy-900">{p.tiempo}</span></p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-faint">El valor se define según alcance, contenido y número de páginas. El dominio tiene un costo anual aparte que paga directamente el cliente.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Incluido en todos los proyectos</h2>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {incluidos.map(({ icon: Icon, t, d }) => (
                <div key={t}>
                  <dt className="flex items-center gap-2 font-semibold text-navy-900"><Icon className="h-4 w-4 text-teal-600" aria-hidden="true" />{t}</dt>
                  <dd className="mt-1.5 text-sm text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Proceso</h2>
            <ol className="mt-8 space-y-4">
              {proceso.map((p, i) => (
                <li key={p} className="flex items-center gap-4">
                  <span className="tnum flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-teal-500 text-sm font-semibold text-navy-900">{i + 1}</span>
                  <span className="text-navy-900">{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </ServicePage>
  );
}
