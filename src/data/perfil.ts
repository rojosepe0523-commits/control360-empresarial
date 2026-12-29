/**
 * Perfil profesional y casos reales del portafolio.
 * Los casos describen proyectos reales de forma ANÓNIMA: no se nombran empresas, personas,
 * enlaces internos ni datos técnicos de conexión. No se publican cifras que no estén confirmadas.
 */

export const PERFIL = {
  nombre: "Roberto José Serrano Pérez",
  titulo: "Ingeniero de Sistemas · Especialista en Gestión y Dirección de Proyectos",
  ubicacion: "Valle del Cauca, Colombia",
  github: "https://github.com/rojosepe0523-commits",
  linkedin: "https://www.linkedin.com/in/roberto-jos%C3%A9-serrano-perez-aa9170398/",
  correo: "robertoserrano1988@outlook.com",
  whatsapp: "573187094188",
  whatsappVisible: "318 709 4188",
  foto: "/roberto-serrano.jpg",
  resumen:
    "Más de 10 años implementando tecnología en empresas: ERP SAP S/4HANA, inteligencia de negocios, gobierno de datos y automatización de procesos. Hoy coordino plataformas tecnológicas en una empresa del sector construcción e ingeniería, donde construyo aplicaciones, tableros y automatizaciones con IA para áreas operativas y administrativas.",
  enfoque:
    "Me interesa que la tecnología se note en la operación: menos digitación, información confiable y decisiones a tiempo. Trabajo por fases, con victorias tempranas, documentación y capacitación para que las soluciones sigan funcionando cuando el proyecto termina.",
  logros: [
    "Automatizaciones que redujeron tiempos de proceso en más del 50 %.",
    "Salidas en vivo de sistemas en varias sedes, con grandes grupos de usuarios.",
    "Tableros de indicadores usados por varias áreas de negocio.",
  ],
  competencias: [
    { area: "ERP y SAP", items: ["Implementación SAP S/4HANA", "Roles, perfiles y autorizaciones", "Auditoría funcional de seguridad", "CDS Views", "SAP Analytics Cloud"] },
    { area: "Datos e inteligencia de negocios", items: ["Power BI", "Qlik Sense y QlikView", "Gobierno y calidad de datos", "Power Query y SQL", "Modelos de datos en estrella"] },
    { area: "Automatización e IA", items: ["Python y RPA", "Google Apps Script", "AppSheet", "Google Workspace Studio (Gemini)", "ChatGPT y Claude"] },
    { area: "Gestión", items: ["Dirección de proyectos", "Scrum", "Gestión del cambio y capacitación", "Seguridad de la información", "Documentación de procesos"] },
  ],
  trayectoria: [
    { periodo: "2026 – hoy", rol: "Coordinador de plataformas tecnológicas", sector: "Construcción e ingeniería", detalle: "Aplicaciones de campo, tableros conectados al ERP, portal de accesos, automatizaciones con IA y responsable del área de seguridad de la información." },
    { periodo: "Antes", rol: "Implementación ERP, BI y gobierno de datos", sector: "Industria y servicios", detalle: "Proyectos de implementación SAP S/4HANA, administración de seguridad SAP, tableros de BI y automatización de procesos con Python y RPA." },
  ],
  certificaciones: [
    "Power BI", "Claude AI", "ChatGPT", "Scrum Profesional", "Seguridad Informática para Empresas", "Python Básico",
    "Pensamiento Lógico: Algoritmos y Diagramas de Flujo", "Terminal y Línea de Comandos", "Programación Básica", "Inteligencia Emocional",
  ],
};

export interface CasoReal {
  id: string;
  titulo: string;
  sector: string;
  estado: "En producción" | "En validación" | "Fase 1 completada";
  problema: string;
  solucion: string[];
  tecnologias: string[];
  resultado: string[];
  servicio: string; // href del servicio relacionado
}

export const CASOS: CasoReal[] = [
  {
    id: "dashboard-presupuesto-erp",
    titulo: "Tablero de presupuesto conectado al ERP",
    sector: "Construcción e ingeniería",
    estado: "Fase 1 completada",
    problema: "El seguimiento del presupuesto por áreas se hacía en archivos de Excel independientes, con cifras difíciles de conciliar contra el ERP y sin una vista única de lo disponible, comprometido y consumido.",
    solucion: [
      "Conexión de solo lectura al almacén de datos del ERP y consultas SQL sobre el modelo en estrella.",
      "Extracción con Power Query hacia un libro en la nube y cargue a un tablero web en Apps Script.",
      "Reglas de negocio del área financiera: disponible = proyectado − asegurado; asegurado = contratado + comprado.",
      "Control de acceso por roles y áreas, con panel de administración.",
      "Cargue manual de respaldo con plantilla descargable, y cargues programados dos veces al día.",
    ],
    tecnologias: ["SQL Server", "Power Query", "Google Sheets", "Apps Script", "Modelo dimensional"],
    resultado: [
      "Primer cargue real: 1.099 registros de 14 áreas, cuadrados contra el control del área.",
      "Una sola vista de presupuesto con filtros y descarga a Excel.",
      "Base lista para sumar contratos, actas, pólizas y trazabilidad de pagos.",
    ],
    servicio: "/servicios/tableros-bi",
  },
  {
    id: "apps-campo-ambiental",
    titulo: "Aplicaciones de campo para replanteo ambiental",
    sector: "Construcción e ingeniería",
    estado: "En validación",
    problema: "La información de replanteo ambiental en tres proyectos se levantaba en formatos y hojas sueltas, sin estructura común ni control de quién registraba qué.",
    solucion: [
      "Tres aplicaciones móviles (una por proyecto) construidas sobre un mismo modelo replicable.",
      "Conexión a una base común de colaboradores para usuarios y roles.",
      "Caracterización de campos con el área ambiental y datos de inicio precargados.",
      "Capacitaciones separadas por rol, publicadas en la intranet.",
    ],
    tecnologias: ["AppSheet", "Google Sheets", "Google Drive"],
    resultado: [
      "Un modelo de app reutilizable para nuevos proyectos.",
      "Captura estructurada desde el celular, en lugar de formatos sueltos.",
      "Las tres apps en revisión de la oficina de proyectos antes de salir en vivo.",
    ],
    servicio: "/servicios/automatizaciones-ia",
  },
  {
    id: "automatizaciones-workspace",
    titulo: "Automatizaciones con IA en Google Workspace",
    sector: "Construcción e ingeniería",
    estado: "Fase 1 completada",
    problema: "Tareas administrativas repetitivas (recordatorios de reuniones, solicitudes de permiso, consultas frecuentes) consumían tiempo de varias áreas.",
    solucion: [
      "Diagnóstico y hoja de ruta por fases, empezando por victorias tempranas.",
      "Flujos con Gemini en Google Workspace Studio: recordatorios de reuniones en Chat y solicitud de permisos, entre otros.",
      "Flujos alojados en una cuenta institucional para que el conocimiento quede en la empresa.",
      "Cada proceso documentado: manual de funciones con las instrucciones usadas, presentación de uso y manual de usuario.",
    ],
    tecnologias: ["Google Workspace Studio", "Gemini", "Google Chat", "Google Drive"],
    resultado: [
      "Fase 1 con cuatro flujos activos.",
      "Un flujo se desactivó tras las pruebas porque no aportaba lo esperado: también es un resultado.",
      "Documentación lista para que otra persona pueda mantener los flujos.",
    ],
    servicio: "/servicios/automatizaciones-ia",
  },
  {
    id: "portal-accesos",
    titulo: "Portal de solicitudes de accesos y contraseñas",
    sector: "Construcción e ingeniería",
    estado: "En validación",
    problema: "Las solicitudes de desbloqueo, contraseñas y accesos a sistemas llegaban por correo y chat, sin consecutivo ni trazabilidad.",
    solucion: [
      "Portal web para toda la compañía con formulario de solicitud por sistema.",
      "Roles separados para usuarios y administradores, con inicio de sesión corporativo.",
      "Entornos de desarrollo y producción separados, y código versionado en GitHub.",
    ],
    tecnologias: ["Google Apps Script", "Google Sheets", "GitHub"],
    resultado: [
      "Un solo canal para las solicitudes de acceso, con registro de cada caso.",
      "Administración a cargo de una cuenta institucional del área de tecnología.",
    ],
    servicio: "/servicios/automatizaciones-ia",
  },
  {
    id: "compras-anticipos",
    titulo: "Flujo de compras con anticipo",
    sector: "Construcción e ingeniería",
    estado: "En validación",
    problema: "Las compras que requieren anticipo pasaban por compras, control interno y contabilidad con documentos separados y seguimiento manual.",
    solucion: [
      "Aplicación para registrar y aprobar compras con anticipo.",
      "Integración con la app de control interno y con la radicación contable.",
      "Usuarios alineados con la base común de colaboradores de la compañía.",
      "Respaldo de las apps productivas antes de cualquier cambio.",
    ],
    tecnologias: ["AppSheet", "Google Sheets"],
    resultado: [
      "Un mismo flujo visible para compras, control interno y contabilidad.",
      "Preparada para su salida a producción.",
    ],
    servicio: "/servicios/automatizaciones-ia",
  },
];
