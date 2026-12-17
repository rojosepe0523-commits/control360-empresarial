import Link from "next/link";
import {
  ArrowRight, BarChart3, CheckCircle2, ClipboardCheck, FileSpreadsheet, FolderKanban, Inbox, ListChecks,
  PiggyBank, ScanSearch, ShoppingCart, Timer, Workflow,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { DashboardPreview } from "@/components/site/DashboardPreview";
import { DiagnosticForm } from "@/components/site/DiagnosticForm";
import { Logo } from "@/components/Logo";
import { buttonClass } from "@/components/ui/Button";

const problemas = [
  { icon: FileSpreadsheet, t: "Información dispersa", d: "Cada área lleva su propio Excel, sus correos y sus formatos. Nadie tiene la misma versión de los datos." },
  { icon: PiggyBank, t: "Presupuestos difíciles de controlar", d: "Se conoce lo gastado cuando ya se gastó; los compromisos firmados no aparecen hasta que se causan." },
  { icon: Inbox, t: "Compras manuales", d: "Solicitudes por correo, aprobaciones verbales y seguimiento por teléfono, sin validar el saldo disponible." },
  { icon: ListChecks, t: "Falta de seguimiento", d: "Las actividades se asignan en reuniones y se pierden entre pendientes sin responsable ni fecha clara." },
  { icon: Timer, t: "Reportes tardíos", d: "Consolidar el informe gerencial toma días de copiar, pegar y conciliar cifras entre archivos." },
  { icon: ScanSearch, t: "Baja trazabilidad", d: "Es difícil saber quién aprobó qué, cuándo cambió un estado o de dónde salió una cifra." },
];

const modulos = [
  { icon: FolderKanban, t: "Gestión de proyectos", d: "Portafolio con responsables, fechas, estado y avance físico frente a la ejecución financiera.", href: "/demo/proyectos" },
  { icon: PiggyBank, t: "Control presupuestal", d: "Presupuesto inicial, modificaciones, ejecutado, comprometido y saldo disponible por proyecto y rubro.", href: "/demo/presupuesto" },
  { icon: ShoppingCart, t: "Gestión de compras", d: "Solicitudes con flujo de estados e historial; la aprobación valida el saldo del rubro.", href: "/demo/compras" },
  { icon: ClipboardCheck, t: "Seguimiento de actividades", d: "Tareas por proyecto con responsable, prioridad y vencimiento; los atrasos se detectan solos.", href: "/demo/actividades" },
  { icon: BarChart3, t: "Indicadores empresariales", d: "Dashboard gerencial calculado directamente desde los registros operativos.", href: "/demo" },
  { icon: Workflow, t: "Automatización de procesos", d: "Reglas, validaciones y reportes exportables para reducir tareas repetitivas. Se diseña en cada implementación.", href: "/demo/reportes" },
];

const beneficios = [
  { t: "Centralización", d: "Proyectos, presupuestos, compras y actividades en un mismo lugar y con un mismo criterio." },
  { t: "Visibilidad", d: "La gerencia ve el estado del portafolio sin esperar el cierre de mes." },
  { t: "Trazabilidad", d: "Cada cambio de estado queda registrado con fecha y responsable." },
  { t: "Control", d: "Las compras no se aprueban si el rubro no tiene saldo disponible." },
  { t: "Eficiencia", d: "Menos consolidación manual y menos reprocesos entre áreas." },
  { t: "Mejores decisiones", d: "Ejecución financiera, compromisos y avance físico leídos juntos." },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* INICIO */}
        <section className="relative overflow-hidden border-b border-line bg-mist">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{ backgroundImage: "linear-gradient(#e2e7eb 1px, transparent 1px), linear-gradient(90deg, #e2e7eb 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "linear-gradient(to bottom, black, transparent 85%)" }}
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden="true" />
                Para constructoras, contratistas, ingeniería y servicios
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl">
                Controla tus proyectos, presupuestos y operaciones <span className="text-teal-600">desde un solo lugar.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                Control360 Empresarial reemplaza los archivos sueltos, los correos y los formatos aislados por una plataforma donde la gerencia
                ve en tiempo real cuánto se ha aprobado, ejecutado y comprometido en cada proyecto.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/demo" className={buttonClass("primary", "lg")}>
                  Explorar demostración <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#diagnostico" className={buttonClass("secondary", "lg")}>Solicitar diagnóstico</a>
              </div>
              <p className="mt-4 text-xs text-ink-faint">La demostración usa una empresa y datos completamente ficticios.</p>
            </div>
            <DashboardPreview />
          </div>
        </section>

        {/* PROBLEMAS */}
        <section id="problemas" className="scroll-mt-16 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Problemas que resolvemos</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Cuando la operación vive en archivos sueltos, el control llega tarde.</h2>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {problemas.map(({ icon: Icon, t, d }) => (
                <div key={t} className="bg-white p-6">
                  <Icon className="h-5 w-5 text-navy-700" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold text-navy-900">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOLUCIONES */}
        <section id="soluciones" className="scroll-mt-16 border-y border-line bg-mist py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Soluciones</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Seis módulos conectados por los mismos datos.</h2>
                <p className="mt-3 text-ink-soft">Una compra aprobada se refleja como compromiso en el presupuesto; una compra ejecutada, como ejecución. Sin conciliaciones manuales.</p>
              </div>
            </div>
            <ol className="mt-12 grid gap-x-10 md:grid-cols-2">
              {modulos.map(({ icon: Icon, t, d, href }, i) => (
                <li key={t} className="flex gap-5 border-t border-line-strong py-6">
                  <span className="tnum pt-0.5 text-sm font-medium text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-teal-600" aria-hidden="true" />
                      <h3 className="font-semibold text-navy-900">{t}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d}</p>
                    <Link href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:text-teal-600">
                      Ver en la demostración <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section id="beneficios" className="scroll-mt-16 bg-navy-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-teal-500">Beneficios</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">Menos tiempo consolidando cifras. Más tiempo decidiendo.</h2>
                <p className="mt-4 leading-relaxed text-white/70">
                  Los resultados dependen de cada empresa y de su punto de partida. Por eso cada implementación empieza con un diagnóstico de procesos.
                </p>
              </div>
              <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {beneficios.map((b) => (
                  <div key={b.t} className="border-l-2 border-teal-500 pl-5">
                    <dt className="font-semibold">{b.t}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-white/70">{b.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* DEMOSTRACIÓN */}
        <section id="demostracion" className="scroll-mt-16 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid items-center gap-10 rounded-3xl border border-line p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Demostración</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Recorre la plataforma con una constructora ficticia.</h2>
                <p className="mt-4 leading-relaxed text-ink-soft">
                  Constructora Horizonte S.A.S. es una empresa inventada con cinco proyectos, solicitudes de compra y actividades. Puedes filtrar,
                  aprobar compras, cambiar estados y exportar reportes: todo ocurre en tu navegador y puedes restablecer los datos en cualquier momento.
                </p>
                <ul className="mt-6 grid gap-2 text-sm text-navy-900 sm:grid-cols-2">
                  {["Dashboard gerencial", "Portafolio de proyectos", "Control presupuestal por rubro", "Flujo de compras con validación de saldo", "Actividades y atrasos", "Reportes exportables a CSV"].map((x) => (
                    <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />{x}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <Link href="/demo" className={buttonClass("primary", "lg", "w-full lg:w-auto")}>
                  Ingresar a la demostración <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="text-xs text-ink-faint lg:text-right">Sin registro. Entorno de demostración con datos ficticios.</p>
              </div>
            </div>
          </div>
        </section>

        {/* DIAGNÓSTICO */}
        <section id="diagnostico" className="scroll-mt-16 border-t border-line bg-mist py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Solicitar diagnóstico</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Empecemos por entender cómo opera hoy tu empresa.</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">El diagnóstico revisa cómo se controlan hoy los proyectos, el presupuesto y las compras, e identifica qué procesos conviene centralizar o automatizar primero.</p>
              <ol className="mt-8 space-y-4 text-sm">
                {["Levantamiento de procesos y fuentes de información actuales.", "Priorización de módulos e indicadores para tu operación.", "Propuesta de implementación por etapas."].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="tnum flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-white">{i + 1}</span>
                    <span className="pt-0.5 text-navy-900">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <DiagnosticForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-navy-950 text-white/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">Plataforma de control de proyectos, presupuestos, compras y actividades para empresas que quieren dejar atrás los archivos dispersos.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Servicios</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Implementación de Control360</li>
              <li>Diagnóstico de procesos</li>
              <li>Automatización de procesos</li>
              <li>Tableros e indicadores</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Contacto</h3>
            <p className="mt-4 text-sm">Escríbenos desde el formulario de diagnóstico y te respondemos por correo.</p>
            <a href="#diagnostico" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-500 hover:text-white">
              Solicitar diagnóstico <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} Control360 Empresarial.</span>
            <span>
              Diseñado y desarrollado por{" "}
              <a href="https://github.com/rojosepe0523-commits" className="text-white/70 underline-offset-2 hover:text-white hover:underline">Roberto José Serrano Pérez</a>
              {" "}· Versión demostrativa con datos ficticios.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
