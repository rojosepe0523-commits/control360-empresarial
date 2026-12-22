import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";
import { CatalogoCursos } from "@/components/servicios/CatalogoCursos";
import { CURSOS } from "@/data/servicios";

export const metadata: Metadata = {
  title: "Capacitaciones",
  description: "Programas prácticos en IA generativa, Power BI, control de proyectos, automatización y seguridad digital.",
};

const pasos = [
  { t: "Diagnóstico", d: "Entendemos las tareas, herramientas y nivel actual del equipo." },
  { t: "Adaptación", d: "Ajustamos ejercicios y ejemplos a los documentos y procesos de la empresa." },
  { t: "Taller práctico", d: "Sesiones cortas, con práctica en cada módulo y material de apoyo." },
  { t: "Cierre y seguimiento", d: "Evaluación final, entregables y una sesión de dudas posterior." },
];

const agenda = [
  { hora: "8:00", tema: "Bienvenida y diagnóstico rápido del grupo", tipo: "Introducción" },
  { hora: "8:30", tema: "Qué hace un modelo de lenguaje y qué datos no compartir", tipo: "Teoría" },
  { hora: "9:30", tema: "Estructura de una buena instrucción: rol, contexto, formato, límites", tipo: "Teoría" },
  { hora: "10:15", tema: "Pausa", tipo: "Pausa" },
  { hora: "10:30", tema: "Práctica: resumir un acta y extraer compromisos", tipo: "Práctica" },
  { hora: "11:30", tema: "Práctica: comparar tres cotizaciones en una tabla", tipo: "Práctica" },
  { hora: "12:30", tema: "Almuerzo", tipo: "Pausa" },
  { hora: "13:30", tema: "Verificación de respuestas y errores frecuentes", tipo: "Teoría" },
  { hora: "14:15", tema: "Taller por área: tres tareas propias con instrucciones reutilizables", tipo: "Práctica" },
  { hora: "15:45", tema: "Evaluación, guía de uso responsable y cierre", tipo: "Cierre" },
];

export default function CapacitacionesPage() {
  const totalHoras = CURSOS.reduce((a, c) => a + c.horas, 0);
  return (
    <ServicePage
      migas={[{ href: "/servicios", label: "Servicios" }, { label: "Capacitaciones" }]}
      etiqueta="Capacitaciones"
      titulo="Equipos que usan bien los datos, la automatización y la IA."
      descripcion={`${CURSOS.length} programas prácticos (${totalHoras} horas en total) que se adaptan a los procesos y documentos de cada empresa. Presenciales, virtuales o híbridos.`}
      necesidad="Capacitación"
    >
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Cómo trabajamos</h2>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p, i) => (
              <li key={p.t} className="bg-white p-6">
                <span className="tnum flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-navy-900">{p.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="ejemplos" className="scroll-mt-16 border-y border-line bg-mist py-20">
        <div className="mx-auto max-w-6xl px-5">
          <CatalogoCursos />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Ejemplo desarrollado</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy-900">Agenda de una jornada: IA generativa aplicada al trabajo administrativo</h2>
            <p className="mt-3 text-ink-soft">
              Así se ve una jornada de 8 horas. Más de la mitad del tiempo es práctica con tareas reales del equipo, no presentaciones.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line text-sm">
              {[
                ["Duración", "8 horas"],
                ["Práctica", `${agenda.filter((a) => a.tipo === "Práctica").length} bloques`],
                ["Grupo sugerido", "8 a 20 personas"],
              ].map(([k, v]) => (
                <div key={k} className="bg-white px-3 py-3">
                  <dt className="text-xs text-ink-faint">{k}</dt>
                  <dd className="mt-0.5 font-semibold text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="divide-y divide-line rounded-2xl border border-line bg-white">
            {agenda.map((a) => (
              <li key={a.hora} className={`flex items-center gap-4 px-5 py-3 text-sm ${a.tipo === "Pausa" ? "bg-mist/60 text-ink-faint" : ""}`}>
                <span className="tnum w-12 shrink-0 font-medium text-navy-900">{a.hora}</span>
                <span className="flex-1 text-navy-900">{a.tema}</span>
                {a.tipo !== "Pausa" && (
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${a.tipo === "Práctica" ? "bg-teal-50 text-teal-600" : "bg-mist text-ink-soft"}`}>{a.tipo}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </ServicePage>
  );
}
