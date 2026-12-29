import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicePage } from "@/components/site/ServicePage";
import { TableroBI } from "@/components/servicios/TableroBI";

export const metadata: Metadata = {
  title: "Tableros de BI",
  description: "Tableros en Power BI, Qlik o web conectados a tus datos: ventas, presupuesto, cartera y operación.",
};

const pasos = [
  { t: "Preguntas de negocio", d: "Definimos qué decisiones debe apoyar el tablero y qué indicadores las responden." },
  { t: "Fuentes y modelo", d: "Conectamos ERP, facturación u hojas de cálculo y armamos un modelo de datos limpio." },
  { t: "Diseño del tablero", d: "Pocas páginas, claras, con filtros útiles y alertas donde importan." },
  { t: "Actualización y uso", d: "Programamos la actualización, configuramos accesos y capacitamos a los usuarios." },
];

const tipos = [
  ["Comercial", "Ventas vs. meta, márgenes, clientes y vendedores."],
  ["Presupuesto y proyectos", "Aprobado, comprometido, ejecutado y saldo por área o proyecto."],
  ["Cartera y tesorería", "Edades de cartera, recaudo y flujo de caja."],
  ["Operación", "Inventarios, compras, tiempos de proceso y cumplimiento."],
];

const herramientas = ["Power BI", "Qlik Sense", "Looker Studio", "Tableros web a la medida", "Excel / Power Query", "SQL"];

export default function TablerosBIPage() {
  return (
    <ServicePage
      migas={[{ href: "/servicios", label: "Servicios" }, { label: "Tableros de BI" }]}
      etiqueta="Tableros de BI"
      titulo="Tus cifras en un solo tablero, actualizado y confiable."
      descripcion="Diseño e implementación de tableros de inteligencia de negocios conectados a tus fuentes de datos, para que la gerencia decida con información del día y no del cierre de mes."
      necesidad="Indicadores y reportes"
    >
      <section id="ejemplos" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Ejemplo interactivo</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Prueba un tablero comercial</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">Filtra por región, línea y mes; todos los indicadores se recalculan. También puedes descargar los datos filtrados.</p>
          <div className="mt-10"><TableroBI /></div>
        </div>
      </section>

      <section className="border-y border-line bg-mist py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Tableros que construimos</h2>
            <dl className="mt-8 space-y-5">
              {tipos.map(([t, d]) => (
                <div key={t} className="border-l-2 border-teal-500 pl-4">
                  <dt className="font-semibold text-navy-900">{t}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-sm font-semibold text-navy-900">Herramientas</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {herramientas.map((h) => <li key={h} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-navy-900">{h}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Cómo trabajamos</h2>
            <ol className="mt-8 space-y-5">
              {pasos.map((p, i) => (
                <li key={p.t} className="flex gap-4">
                  <span className="tnum flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">{i + 1}</span>
                  <div><div className="font-semibold text-navy-900">{p.t}</div><p className="mt-1 text-sm text-ink-soft">{p.d}</p></div>
                </li>
              ))}
            </ol>
            <Link href="/servicios/capacitaciones" className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-teal-600">
              ¿Quieres que tu equipo construya sus propios tableros? Mira el curso de Power BI <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </ServicePage>
  );
}
