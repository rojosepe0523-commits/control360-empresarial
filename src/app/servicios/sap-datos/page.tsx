import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";
import { AnalizadorCalidad, MatrizSoD } from "@/components/servicios/HerramientasDatos";

export const metadata: Metadata = {
  title: "Consultoría SAP y gobierno de datos",
  description: "Roles y autorizaciones SAP, segregación de funciones, auditoría funcional de seguridad y calidad de datos maestros.",
};

const servicios = [
  { t: "Roles y autorizaciones SAP", d: "Diseño y depuración de roles, perfiles y objetos de autorización según los procesos reales." },
  { t: "Segregación de funciones", d: "Matriz de conflictos, revisión de usuarios y plan de mitigación con controles compensatorios." },
  { t: "Auditoría funcional de seguridad", d: "Revisión de accesos críticos, usuarios genéricos, privilegios excesivos y evidencias para auditoría." },
  { t: "Soporte a implementaciones S/4HANA", d: "Acompañamiento en migración de datos, pruebas, salida en vivo y estabilización." },
  { t: "Gobierno de datos", d: "Responsables por dato, reglas de calidad, políticas de creación de maestros y tableros de seguimiento." },
  { t: "Calidad de datos maestros", d: "Depuración de terceros, materiales y clientes: duplicados, formatos y campos obligatorios." },
];

export default function SapDatosPage() {
  return (
    <ServicePage
      migas={[{ href: "/servicios", label: "Servicios" }, { label: "SAP y gobierno de datos" }]}
      etiqueta="Consultoría SAP y gobierno de datos"
      titulo="Accesos bajo control y datos en los que se puede confiar."
      descripcion="Consultoría en seguridad y autorizaciones SAP, segregación de funciones y calidad de datos maestros, basada en experiencia en implementaciones de S/4HANA."
      necesidad="Consultoría SAP o datos"
    >
      <section id="ejemplos" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Herramienta 1</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Revisión de segregación de funciones</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            ¿Alguien puede crear un proveedor y también pagarle? Esta matriz muestra cómo se detectan los conflictos en el ciclo de compras y pagos.
          </p>
          <div className="mt-8"><MatrizSoD /></div>

          <p className="mt-20 text-sm font-semibold uppercase tracking-wider text-teal-600">Herramienta 2</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900">Diagnóstico de calidad de datos</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Sube un CSV de proveedores, clientes o materiales y mira de inmediato vacíos, formatos inválidos, espacios sobrantes y registros duplicados.
          </p>
          <div className="mt-8"><AnalizadorCalidad /></div>
        </div>
      </section>

      <section className="border-y border-line bg-mist py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Qué incluye</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s) => (
              <div key={s.t} className="bg-white p-6">
                <h3 className="font-semibold text-navy-900">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-faint">SAP y S/4HANA son marcas de SAP SE. Este es un servicio de consultoría independiente.</p>
        </div>
      </section>
    </ServicePage>
  );
}
