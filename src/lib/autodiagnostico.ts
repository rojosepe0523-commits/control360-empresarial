/** Autodiagnóstico de madurez digital y seguridad (orientativo; no reemplaza un diagnóstico profesional). */

export interface Pregunta {
  id: string;
  texto: string;
}

export interface Area {
  id: string;
  nombre: string;
  preguntas: Pregunta[];
  recomendacion: string;
  servicio: { titulo: string; href: string; necesidad: string };
}

export const ESCALA = [
  { valor: 0, etiqueta: "No" },
  { valor: 1, etiqueta: "Poco" },
  { valor: 2, etiqueta: "En buena parte" },
  { valor: 3, etiqueta: "Sí, totalmente" },
];

export const AREAS: Area[] = [
  {
    id: "datos",
    nombre: "Datos e indicadores",
    preguntas: [
      { id: "d1", texto: "La gerencia consulta los indicadores principales sin pedir que alguien los arme a mano." },
      { id: "d2", texto: "Existe una sola versión de las cifras clave (ventas, presupuesto, cartera) que todos usan." },
      { id: "d3", texto: "Los datos maestros (clientes, proveedores, productos) tienen responsables y reglas de creación." },
    ],
    recomendacion: "Centralizar las cifras clave en un tablero que se actualice solo y definir responsables de los datos maestros.",
    servicio: { titulo: "Tableros de BI", href: "/servicios/tableros-bi", necesidad: "Indicadores y reportes" },
  },
  {
    id: "procesos",
    nombre: "Procesos y control",
    preguntas: [
      { id: "p1", texto: "Las compras y gastos se aprueban en un flujo definido que verifica el presupuesto disponible." },
      { id: "p2", texto: "Se puede saber en minutos el estado de un proyecto, una solicitud o un pago." },
      { id: "p3", texto: "Los procesos principales están documentados y se cumplen igual en todas las áreas." },
    ],
    recomendacion: "Llevar proyectos, presupuestos y compras a una plataforma con flujos de aprobación y trazabilidad.",
    servicio: { titulo: "Plataforma Control360", href: "/demo", necesidad: "Control de proyectos" },
  },
  {
    id: "automatizacion",
    nombre: "Automatización e IA",
    preguntas: [
      { id: "a1", texto: "Las tareas repetitivas (digitar, copiar entre archivos, enviar recordatorios) están automatizadas." },
      { id: "a2", texto: "Los formularios y solicitudes llegan directamente a un registro, no a un correo que alguien transcribe." },
      { id: "a3", texto: "El equipo usa la IA con reglas claras sobre qué información se puede compartir." },
    ],
    recomendacion: "Identificar las tres tareas más repetitivas y automatizarlas, con IA donde haya que leer o clasificar información.",
    servicio: { titulo: "Automatizaciones con IA", href: "/servicios/automatizaciones-ia", necesidad: "Automatización con IA" },
  },
  {
    id: "personas",
    nombre: "Personas y adopción",
    preguntas: [
      { id: "h1", texto: "El equipo recibe capacitación cuando se adopta una herramienta nueva." },
      { id: "h2", texto: "Hay personas en las áreas que proponen y lideran mejoras con tecnología." },
      { id: "h3", texto: "Las herramientas que se implementan se siguen usando seis meses después." },
    ],
    recomendacion: "Acompañar cada herramienta con capacitación práctica y referentes por área que impulsen su uso.",
    servicio: { titulo: "Capacitaciones", href: "/servicios/capacitaciones", necesidad: "Capacitación" },
  },
  {
    id: "seguridad",
    nombre: "Seguridad de la información",
    preguntas: [
      { id: "s1", texto: "Las cuentas de correo y sistemas críticos tienen verificación en dos pasos." },
      { id: "s2", texto: "Los accesos se retiran el mismo día en que alguien sale de la empresa o cambia de cargo." },
      { id: "s3", texto: "Nadie puede crear un proveedor y también pagarle (segregación de funciones)." },
    ],
    recomendacion: "Revisar accesos y segregación de funciones, activar verificación en dos pasos y capacitar al personal en fraudes por correo.",
    servicio: { titulo: "SAP y gobierno de datos", href: "/servicios/sap-datos", necesidad: "Consultoría SAP o datos" },
  },
];

export type Respuestas = Record<string, number>;

export interface ResultadoArea {
  area: Area;
  puntaje: number; // 0–100
  respondidas: number;
}

export interface Resultado {
  areas: ResultadoArea[];
  general: number;
  nivel: { nombre: string; descripcion: string };
  prioridades: ResultadoArea[];
}

export const TOTAL_PREGUNTAS = AREAS.reduce((a, x) => a + x.preguntas.length, 0);

export function nivelDe(p: number) {
  if (p < 35) return { nombre: "Inicial", descripcion: "La operación depende de archivos sueltos y del conocimiento de pocas personas. Hay mucho por ganar con pasos sencillos." };
  if (p < 60) return { nombre: "En desarrollo", descripcion: "Hay herramientas y algunas buenas prácticas, pero conectadas a medias. El siguiente paso es integrar y automatizar." };
  if (p < 85) return { nombre: "Establecido", descripcion: "Los procesos y datos principales están bajo control. Las mejoras están en automatizar y anticipar." };
  return { nombre: "Avanzado", descripcion: "La empresa usa sus datos y herramientas de forma consistente. El reto es sostener y escalar." };
}

export function calcular(respuestas: Respuestas): Resultado {
  const areas = AREAS.map((area) => {
    const vals = area.preguntas.map((p) => respuestas[p.id]).filter((v): v is number => typeof v === "number");
    const max = area.preguntas.length * 3;
    return { area, respondidas: vals.length, puntaje: Math.round((vals.reduce((a, v) => a + v, 0) / max) * 100) };
  });
  const general = Math.round(areas.reduce((a, r) => a + r.puntaje, 0) / areas.length);
  const prioridades = [...areas].sort((a, b) => a.puntaje - b.puntaje).filter((r) => r.puntaje < 85).slice(0, 2);
  return { areas, general, nivel: nivelDe(general), prioridades };
}
