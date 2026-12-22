/**
 * Simulaciones deterministas de las automatizaciones con IA del portafolio.
 * NO usan un modelo de IA: aplican reglas y patrones para mostrar el resultado esperado de cada flujo.
 * En una implementación real, estos pasos los ejecuta un modelo de lenguaje con salida estructurada,
 * dentro de reglas, validaciones y revisión humana.
 */

/* ---------------------------------------------------------------- Clasificador de solicitudes */

export interface Clasificacion {
  categoria: string;
  area: string;
  prioridad: "Alta" | "Media" | "Baja";
  confianza: number; // 0–1
  revisionHumana: boolean;
  palabrasClave: string[];
  resumen: string;
}

const CATEGORIAS: { categoria: string; area: string; claves: string[] }[] = [
  { categoria: "Solicitud de compra", area: "Compras", claves: ["cotización", "cotizacion", "comprar", "compra", "proveedor", "materiales", "orden de compra", "suministro"] },
  { categoria: "Facturación y pagos", area: "Contabilidad", claves: ["factura", "pago", "cuenta de cobro", "retención", "retencion", "transferencia", "abono", "radicar"] },
  { categoria: "Talento humano", area: "Gestión humana", claves: ["vacaciones", "certificado laboral", "nómina", "nomina", "incapacidad", "contrato laboral", "ingreso de personal"] },
  { categoria: "Soporte de tecnología", area: "Tecnología", claves: ["contraseña", "contrasena", "acceso", "correo no", "computador", "impresora", "sistema", "usuario bloqueado", "vpn"] },
  { categoria: "Oportunidad comercial", area: "Comercial", claves: ["propuesta", "cotizar un proyecto", "licitación", "licitacion", "reunión comercial", "interesados en", "presupuesto para"] },
];

const URGENCIA = ["urgente", "hoy", "inmediato", "bloqueado", "vencida", "vencido", "lo antes posible", "parada", "detenida"];
const BAJA = ["cuando puedan", "sin afán", "sin afan", "para el próximo mes", "informativo"];

function normalizar(t: string) {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function clasificarSolicitud(texto: string): Clasificacion | null {
  const t = normalizar(texto);
  if (t.trim().length < 10) return null;
  const puntajes = CATEGORIAS.map((c) => {
    const encontradas = c.claves.filter((k) => t.includes(normalizar(k)));
    return { ...c, encontradas, puntaje: encontradas.length };
  }).sort((a, b) => b.puntaje - a.puntaje);
  const total = puntajes.reduce((a, p) => a + p.puntaje, 0);
  const mejor = puntajes[0];
  const confianza = total === 0 ? 0 : mejor.puntaje / total;
  const urgente = URGENCIA.some((u) => t.includes(normalizar(u)));
  const baja = BAJA.some((u) => t.includes(normalizar(u)));
  const primeraFrase = texto.trim().split(/(?<=[.!?])\s+/)[0] ?? "";
  return {
    categoria: mejor.puntaje ? mejor.categoria : "Sin clasificar",
    area: mejor.puntaje ? mejor.area : "Mesa de entrada",
    prioridad: urgente ? "Alta" : baja ? "Baja" : "Media",
    confianza: Math.round(confianza * 100) / 100,
    revisionHumana: mejor.puntaje === 0 || confianza < 0.6,
    palabrasClave: mejor.encontradas,
    resumen: primeraFrase.length > 140 ? primeraFrase.slice(0, 137) + "…" : primeraFrase,
  };
}

/* ---------------------------------------------------------------- Extracción de facturas */

export interface DatosFactura {
  proveedor: string | null;
  nit: string | null;
  numero: string | null;
  fecha: string | null;
  subtotal: number | null;
  iva: number | null;
  retencion: number | null;
  total: number | null;
  validaciones: { regla: string; ok: boolean; detalle: string }[];
}

function aNumero(s: string | undefined): number | null {
  if (!s) return null;
  const limpio = s.replace(/[$\s]/g, "").replace(/\./g, "").replace(",", ".");
  const n = Number(limpio);
  return Number.isFinite(n) ? n : null;
}

function campoValor(texto: string, etiquetas: string[]): number | null {
  for (const et of etiquetas) {
    const m = texto.match(new RegExp(`${et}[^\\d$\\n]*\\$?\\s*([\\d.]+(?:,\\d{1,2})?)`, "i"));
    if (m) return aNumero(m[1]);
  }
  return null;
}

/** Dígito de verificación del NIT colombiano (algoritmo de la DIAN). */
export function digitoVerificacionNIT(base: string): number {
  const pesos = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  const d = base.replace(/\D/g, "").split("").reverse();
  const suma = d.reduce((acc, n, i) => acc + Number(n) * pesos[i], 0);
  const r = suma % 11;
  return r > 1 ? 11 - r : r;
}

export function extraerFactura(texto: string): DatosFactura {
  const nitM = texto.match(/NIT[:.\s]*([\d.]{9,13})\s*-\s*(\d)/i);
  const numM = texto.match(/(?:factura(?:\s+electr[oó]nica)?(?:\s+de\s+venta)?\s*(?:n[ºo°.]*|no\.?|número)?)\s*[:#]?\s*([A-Z]{1,4}-?\d{2,10})/i);
  const fechaM = texto.match(/fecha(?:\s+de\s+(?:emisi[oó]n|expedici[oó]n))?\s*[:.]?\s*(\d{1,2}[/-]\d{1,2}[/-]\d{4}|\d{4}-\d{2}-\d{2})/i);
  const provM = texto.split("\n").map((l) => l.trim()).find((l) => /S\.?A\.?S\.?|LTDA|S\.A\./i.test(l));

  const subtotal = campoValor(texto, ["subtotal", "base gravable", "valor antes de iva"]);
  const iva = campoValor(texto, ["iva(?:\\s*\\d+\\s*%)?"]);
  const retencion = campoValor(texto, ["retenci[oó]n(?:\\s+en\\s+la\\s+fuente)?", "rete\\s*fuente"]);
  const total = campoValor(texto, ["total a pagar", "valor total", "total"]);

  const validaciones: DatosFactura["validaciones"] = [];
  if (nitM) {
    const esperado = digitoVerificacionNIT(nitM[1]);
    validaciones.push({ regla: "Dígito de verificación del NIT", ok: esperado === Number(nitM[2]), detalle: `Calculado: ${esperado} · En la factura: ${nitM[2]}` });
  } else {
    validaciones.push({ regla: "NIT del proveedor", ok: false, detalle: "No se encontró el NIT" });
  }
  if (subtotal !== null && iva !== null && total !== null) {
    const calculado = subtotal + iva - (retencion ?? 0);
    validaciones.push({
      regla: "Subtotal + IVA − retención = total",
      ok: Math.abs(calculado - total) <= 1,
      detalle: `Calculado: ${calculado.toLocaleString("es-CO")} · Total de la factura: ${total.toLocaleString("es-CO")}`,
    });
  }
  if (subtotal !== null && iva !== null && subtotal > 0) {
    const tasa = (iva / subtotal) * 100;
    validaciones.push({ regla: "IVA cercano al 19 %", ok: Math.abs(tasa - 19) < 0.5, detalle: `Tasa calculada: ${tasa.toFixed(2)} %` });
  }

  return {
    proveedor: provM ?? null,
    nit: nitM ? `${nitM[1]}-${nitM[2]}` : null,
    numero: numM ? numM[1] : null,
    fecha: fechaM ? fechaM[1] : null,
    subtotal,
    iva,
    retencion,
    total,
    validaciones,
  };
}

/* ---------------------------------------------------------------- Resumen de reuniones */

export interface Compromiso {
  responsable: string;
  tarea: string;
  fecha: string | null;
}

export interface ResumenReunion {
  decisiones: string[];
  compromisos: Compromiso[];
  pendientes: string[];
}

// Se usan límites de palabra con soporte Unicode: \b de JavaScript no reconoce letras con tilde.
const VERBOS_COMPROMISO = /(?<![\p{L}])(enviar[áa]|revisar[áa]|preparar[áa]|coordinar[áa]|actualizar[áa]|entregar[áa]|programar[áa]|solicitar[áa]|confirmar[áa]|se encarga de|queda a cargo de|se compromete a)(?![\p{L}])/iu;
const FECHA = /(?<![\p{L}])((?:el\s+)?(?:lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo)(?:\s+\d{1,2})?|\d{1,2}\s+de\s+[a-záéíóú]+|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|mañana|esta semana|la próxima semana)(?![\p{L}\d])/iu;

export function resumirReunion(notas: string): ResumenReunion {
  const frases = notas
    .replace(/\n+/g, ". ")
    .split(/(?<=[.!?])\s+|\.\s*/)
    .map((f) => f.replace(/^[-•*]\s*/, "").trim())
    .filter((f) => f.length > 3);

  const decisiones: string[] = [];
  const compromisos: Compromiso[] = [];
  const pendientes: string[] = [];

  for (const f of frases) {
    if (/\b(se decide|se aprueba|se acuerda|queda aprobado|se define)\b/i.test(f)) {
      decisiones.push(f.replace(/\.$/, ""));
      continue;
    }
    const v = f.match(VERBOS_COMPROMISO);
    if (v) {
      const antes = f.slice(0, v.index).trim();
      const nombre = (antes.match(/([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)\s*$/) ?? [])[1];
      const fecha = (f.match(FECHA) ?? [])[1] ?? null;
      const tarea = f.slice((v.index ?? 0)).replace(FECHA, "").replace(/\s+(antes del?|para el|a más tardar)\s*$/i, "").replace(/\s{2,}/g, " ").trim().replace(/\.$/, "");
      compromisos.push({ responsable: nombre ?? "Sin asignar", tarea: tarea.charAt(0).toUpperCase() + tarea.slice(1), fecha });
      continue;
    }
    if (/\b(pendiente|falta|queda abierto|no se ha)\b/i.test(f)) pendientes.push(f.replace(/\.$/, ""));
  }
  return { decisiones, compromisos, pendientes };
}
