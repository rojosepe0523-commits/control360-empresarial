/**
 * Catálogo de servicios del portafolio Control360.
 * Los ejemplos de negocios (sitios web y casos de automatización) son FICTICIOS y están marcados como tales.
 * No se incluyen precios, clientes, testimonios ni resultados inventados.
 */

export type LineaServicio = "plataforma" | "capacitaciones" | "diseno-web" | "automatizaciones-ia" | "tableros-bi" | "sap-datos";

export interface ResumenServicio {
  id: LineaServicio;
  titulo: string;
  resumen: string;
  href: string;
  incluye: string[];
  necesidad: string; // valor que se preselecciona en el formulario de diagnóstico
}

export const SERVICIOS: ResumenServicio[] = [
  {
    id: "plataforma",
    titulo: "Plataforma Control360",
    resumen: "Control de proyectos, presupuestos, compras y actividades en un solo lugar, con indicadores calculados desde los registros.",
    href: "/demo",
    incluye: ["Dashboard gerencial", "Control presupuestal por rubro", "Flujo de compras con validación de saldo", "Reportes exportables"],
    necesidad: "Control de proyectos",
  },
  {
    id: "capacitaciones",
    titulo: "Capacitaciones",
    resumen: "Programas prácticos para que los equipos trabajen mejor con datos, herramientas digitales e inteligencia artificial.",
    href: "/servicios/capacitaciones",
    incluye: ["Talleres con casos de la empresa", "Modalidad presencial o virtual", "Material y ejercicios incluidos", "Evaluación de cierre"],
    necesidad: "Capacitación",
  },
  {
    id: "diseno-web",
    titulo: "Diseño de páginas web",
    resumen: "Sitios rápidos, adaptados a celular y listos para recibir solicitudes de clientes, con dominio y publicación incluidos en el acompañamiento.",
    href: "/servicios/diseno-web",
    incluye: ["Landing pages y sitios corporativos", "Formularios que llegan al correo", "Diseño adaptable a celular", "Publicación y dominio"],
    necesidad: "Diseño de página web",
  },
  {
    id: "automatizaciones-ia",
    titulo: "Automatizaciones con IA",
    resumen: "Flujos que leen, clasifican y procesan información para quitar trabajo manual repetitivo, con reglas y controles definidos.",
    href: "/servicios/automatizaciones-ia",
    incluye: ["Clasificación de correos y solicitudes", "Extracción de datos de documentos", "Resúmenes y respuestas asistidas", "Integración con hojas, ERP y correo"],
    necesidad: "Automatización con IA",
  },
  {
    id: "tableros-bi",
    titulo: "Tableros de BI",
    resumen: "Tableros en Power BI, Qlik o web conectados a tus fuentes, con indicadores que se actualizan solos.",
    href: "/servicios/tableros-bi",
    incluye: ["Ventas, presupuesto, cartera y operación", "Conexión a ERP, facturación u hojas", "Actualización programada", "Accesos por rol y capacitación"],
    necesidad: "Indicadores y reportes",
  },
  {
    id: "sap-datos",
    titulo: "SAP y gobierno de datos",
    resumen: "Roles y autorizaciones SAP, segregación de funciones, auditoría funcional y calidad de datos maestros.",
    href: "/servicios/sap-datos",
    incluye: ["Matriz de segregación de funciones", "Revisión de accesos críticos", "Depuración de datos maestros", "Reglas y responsables de datos"],
    necesidad: "Consultoría SAP o datos",
  },
];

/* ---------------------------------------------------------------- Capacitaciones */

export type Modalidad = "Presencial" | "Virtual" | "Híbrida";
export type Nivel = "Básico" | "Intermedio" | "Avanzado";

export interface Curso {
  id: string;
  titulo: string;
  area: "Datos" | "Inteligencia artificial" | "Gestión" | "Automatización";
  nivel: Nivel;
  horas: number;
  modalidades: Modalidad[];
  dirigido: string;
  objetivo: string;
  modulos: { titulo: string; temas: string[] }[];
  entregables: string[];
}

export const CURSOS: Curso[] = [
  {
    id: "ia-generativa-equipos",
    titulo: "IA generativa aplicada al trabajo administrativo",
    area: "Inteligencia artificial",
    nivel: "Básico",
    horas: 8,
    modalidades: ["Presencial", "Virtual"],
    dirigido: "Equipos administrativos, financieros, de compras y talento humano.",
    objetivo: "Usar asistentes de IA de forma segura para redactar, resumir, analizar y preparar documentos del día a día.",
    modulos: [
      { titulo: "Fundamentos y uso responsable", temas: ["Qué hace y qué no hace un modelo de lenguaje", "Datos que nunca se deben compartir", "Verificación de respuestas"] },
      { titulo: "Instrucciones efectivas", temas: ["Estructura de una buena instrucción", "Ejemplos, formato y restricciones", "Plantillas reutilizables por área"] },
      { titulo: "Casos prácticos", temas: ["Resumen de actas y correos largos", "Borradores de comunicaciones", "Comparación de cotizaciones en tablas"] },
      { titulo: "Taller con documentos de la empresa", temas: ["Selección de 3 tareas repetitivas", "Construcción de instrucciones propias", "Guía interna de uso"] },
    ],
    entregables: ["Biblioteca de instrucciones por área", "Guía de uso responsable de IA", "Constancia de participación"],
  },
  {
    id: "excel-power-bi",
    titulo: "De Excel a tableros en Power BI",
    area: "Datos",
    nivel: "Intermedio",
    horas: 16,
    modalidades: ["Presencial", "Virtual", "Híbrida"],
    dirigido: "Analistas, coordinadores y líderes que hoy consolidan información en hojas de cálculo.",
    objetivo: "Pasar de informes manuales a tableros que se actualizan desde las fuentes de datos.",
    modulos: [
      { titulo: "Datos ordenados", temas: ["Tablas y tipos de datos", "Errores comunes de consolidación", "Limpieza con Power Query"] },
      { titulo: "Modelo de datos", temas: ["Tablas de hechos y dimensiones", "Relaciones", "Calendario"] },
      { titulo: "Medidas con DAX", temas: ["SUM, CALCULATE y filtros", "Comparativos contra presupuesto", "Indicadores de ejecución"] },
      { titulo: "Diseño del tablero", temas: ["Qué gráfico usar para cada pregunta", "Jerarquía visual", "Publicación y actualización"] },
    ],
    entregables: ["Tablero construido con datos de práctica", "Plantilla de modelo presupuestal", "Constancia de participación"],
  },
  {
    id: "control-proyectos",
    titulo: "Control de proyectos y presupuestos",
    area: "Gestión",
    nivel: "Intermedio",
    horas: 12,
    modalidades: ["Presencial", "Virtual"],
    dirigido: "Directores de obra, residentes, coordinadores de proyecto y áreas financieras.",
    objetivo: "Controlar ejecución, compromisos y avance físico con un mismo criterio y anticipar desviaciones.",
    modulos: [
      { titulo: "Presupuesto vivo", temas: ["Presupuesto inicial y modificaciones", "Ejecutado vs. comprometido", "Saldo disponible"] },
      { titulo: "Avance físico vs. financiero", temas: ["Curva S", "Alertas tempranas", "Lectura conjunta de indicadores"] },
      { titulo: "Compras con control", temas: ["Flujo de solicitudes y aprobaciones", "Validación de saldo por rubro", "Trazabilidad"] },
      { titulo: "Reporte gerencial", temas: ["Indicadores mínimos", "Cadencia de seguimiento", "Práctica con Control360"] },
    ],
    entregables: ["Plantilla de control presupuestal", "Lista de indicadores recomendados", "Constancia de participación"],
  },
  {
    id: "automatizacion-sin-codigo",
    titulo: "Automatización de procesos sin código",
    area: "Automatización",
    nivel: "Básico",
    horas: 12,
    modalidades: ["Virtual", "Híbrida"],
    dirigido: "Personas que repiten tareas en correo, formularios y hojas de cálculo.",
    objetivo: "Identificar procesos automatizables y construir flujos simples con herramientas de oficina.",
    modulos: [
      { titulo: "Encontrar qué automatizar", temas: ["Mapa del proceso actual", "Frecuencia, volumen y errores", "Priorización"] },
      { titulo: "Formularios y hojas conectadas", temas: ["Captura estructurada", "Validaciones", "Notificaciones automáticas"] },
      { titulo: "Aprobaciones y recordatorios", temas: ["Flujos con responsables", "Fechas y alertas", "Registro de cambios"] },
      { titulo: "Proyecto final", temas: ["Automatizar un proceso real del área", "Pruebas", "Documentación"] },
    ],
    entregables: ["Un flujo automatizado funcionando", "Ficha del proceso documentado", "Constancia de participación"],
  },
  {
    id: "agentes-ia",
    titulo: "Diseño de agentes y flujos con IA",
    area: "Inteligencia artificial",
    nivel: "Avanzado",
    horas: 16,
    modalidades: ["Virtual", "Presencial"],
    dirigido: "Equipos de tecnología, analistas de procesos y líderes de transformación digital.",
    objetivo: "Diseñar automatizaciones con IA que interpreten información y actúen dentro de reglas, permisos y controles.",
    modulos: [
      { titulo: "Arquitectura", temas: ["Modelo, herramientas e instrucciones", "Límites y permisos", "Cuándo no usar IA"] },
      { titulo: "Integraciones", temas: ["APIs, hojas de cálculo y correo", "Datos estructurados de salida", "Manejo de errores"] },
      { titulo: "Control y seguridad", temas: ["Validaciones y revisión humana", "Registro de acciones", "Protección de datos"] },
      { titulo: "Prototipo", temas: ["Caso de uso de la empresa", "Pruebas con ejemplos reales", "Plan de puesta en marcha"] },
    ],
    entregables: ["Prototipo de flujo con IA", "Matriz de riesgos y controles", "Constancia de participación"],
  },
  {
    id: "seguridad-digital",
    titulo: "Buenas prácticas de seguridad digital",
    area: "Gestión",
    nivel: "Básico",
    horas: 4,
    modalidades: ["Presencial", "Virtual"],
    dirigido: "Todo el personal con acceso a correo y sistemas de la empresa.",
    objetivo: "Reducir riesgos cotidianos: suplantación, contraseñas débiles y manejo inseguro de información.",
    modulos: [
      { titulo: "Amenazas frecuentes", temas: ["Correos fraudulentos", "Suplantación de proveedores", "Ingeniería social"] },
      { titulo: "Cuentas y accesos", temas: ["Contraseñas y gestores", "Verificación en dos pasos", "Solicitud y retiro de accesos"] },
      { titulo: "Información de la empresa", temas: ["Clasificación básica", "Compartir archivos de forma segura", "Qué reportar y a quién"] },
    ],
    entregables: ["Lista de verificación personal", "Guía rápida de reporte de incidentes", "Constancia de participación"],
  },
];

/* ---------------------------------------------------------------- Diseño web */

export interface PaqueteWeb {
  nombre: string;
  ideal: string;
  incluye: string[];
  tiempo: string;
}

export const PAQUETES_WEB: PaqueteWeb[] = [
  {
    nombre: "Landing page",
    ideal: "Lanzar un producto, servicio o campaña",
    incluye: ["Una página con secciones", "Formulario que llega al correo", "Adaptada a celular", "Publicación en internet"],
    tiempo: "1 a 2 semanas",
  },
  {
    nombre: "Sitio corporativo",
    ideal: "Empresas que necesitan presentar servicios y generar confianza",
    incluye: ["Hasta 6 páginas", "Servicios, nosotros y contacto", "Formulario y botón de WhatsApp", "Configuración de dominio"],
    tiempo: "3 a 4 semanas",
  },
  {
    nombre: "Sitio con automatización",
    ideal: "Negocios que reciben solicitudes, reservas o cotizaciones",
    incluye: ["Todo lo del sitio corporativo", "Solicitudes registradas en hoja o sistema", "Respuesta automática al cliente", "Tablero de solicitudes"],
    tiempo: "4 a 6 semanas",
  },
];

export interface EjemploWeb {
  slug: string;
  negocio: string;
  sector: string;
  tipo: string;
  descripcion: string;
  colores: { fondo: string; texto: string; acento: string };
}

export const EJEMPLOS_WEB: EjemploWeb[] = [
  {
    slug: "cafe-altamira",
    negocio: "Café Altamira",
    sector: "Gastronomía",
    tipo: "Landing page",
    descripcion: "Cafetería de especialidad con menú, horarios, ubicación y reservas para grupos.",
    colores: { fondo: "#F6EFE6", texto: "#2B1D14", acento: "#B4532A" },
  },
  {
    slug: "ceiba-contadores",
    negocio: "Ceiba Contadores",
    sector: "Servicios profesionales",
    tipo: "Sitio corporativo",
    descripcion: "Firma contable con servicios, calendario tributario y solicitud de asesoría.",
    colores: { fondo: "#FFFFFF", texto: "#0F2A2E", acento: "#1F7A5C" },
  },
  {
    slug: "ferreteria-el-roble",
    negocio: "Ferretería El Roble",
    sector: "Comercio",
    tipo: "Sitio con automatización",
    descripcion: "Ferretería con catálogo por categorías y cotización en línea que arma la lista del cliente.",
    colores: { fondo: "#1C1F24", texto: "#F4F1EA", acento: "#F2B33D" },
  },
];

/* ---------------------------------------------------------------- Automatizaciones con IA */

export interface CasoAutomatizacion {
  id: string;
  titulo: string;
  problema: string;
  flujo: string[];
  herramientas: string[];
  controles: string[];
  demo: "clasificador" | "facturas" | "resumen" | null;
}

export const CASOS_IA: CasoAutomatizacion[] = [
  {
    id: "clasificador",
    titulo: "Clasificación y enrutamiento de solicitudes",
    problema: "Los correos y formularios llegan a un buzón general y alguien debe leerlos uno a uno para decidir a quién le corresponden.",
    flujo: ["Llega el correo o formulario", "La IA identifica el tipo de solicitud, la prioridad y el área", "Se registra en una hoja o sistema con un consecutivo", "Se notifica al responsable y se responde al remitente"],
    herramientas: ["Correo corporativo", "Modelo de lenguaje vía API", "Google Sheets o base de datos", "Apps Script o Python"],
    controles: ["Categorías cerradas definidas por la empresa", "Casos con baja confianza pasan a revisión humana", "Registro de cada clasificación"],
    demo: "clasificador",
  },
  {
    id: "facturas",
    titulo: "Extracción de datos de facturas y documentos",
    problema: "Las facturas y cuentas de cobro se digitan a mano para radicarlas, con errores y retrasos.",
    flujo: ["Se recibe el PDF o la imagen", "Se extraen NIT, número, fecha, valores e impuestos", "Se validan los datos contra el proveedor y la orden de compra", "Se registra para radicación y se marcan las diferencias"],
    herramientas: ["Lectura de PDF / OCR", "Modelo de lenguaje con salida estructurada", "Hoja de radicación o ERP", "Python"],
    controles: ["Validación de NIT y totales (subtotal + IVA − retenciones)", "Diferencias contra la orden de compra quedan para revisión", "Nada se paga sin aprobación humana"],
    demo: "facturas",
  },
  {
    id: "resumen",
    titulo: "Resúmenes de reuniones y seguimiento de compromisos",
    problema: "Las actas tardan días en salir y los compromisos se pierden entre correos.",
    flujo: ["Se toma la transcripción o las notas de la reunión", "La IA redacta el resumen y extrae compromisos con responsable y fecha", "Los compromisos se cargan en el tablero de actividades", "Se envían recordatorios antes del vencimiento"],
    herramientas: ["Transcripción de reuniones", "Modelo de lenguaje", "Tablero de actividades (Control360 u hoja)", "Correo"],
    controles: ["El organizador revisa el acta antes de enviarla", "Solo se asignan responsables que asistieron", "Historial de cambios"],
    demo: "resumen",
  },
  {
    id: "compras",
    titulo: "Asistente de compras con validación presupuestal",
    problema: "Las solicitudes de compra se aprueban sin revisar el saldo del rubro ni comparar cotizaciones.",
    flujo: ["El solicitante describe la necesidad en lenguaje natural", "Se identifica el proyecto, el rubro y el valor estimado", "Se valida el saldo disponible y se sugiere el aprobador", "Se genera la solicitud en estado pendiente"],
    herramientas: ["Formulario o chat interno", "Modelo de lenguaje", "Control presupuestal (Control360 o ERP)", "Flujo de aprobación"],
    controles: ["Bloqueo si no hay saldo disponible", "Aprobación siempre humana", "Trazabilidad de cada paso"],
    demo: null,
  },
];
