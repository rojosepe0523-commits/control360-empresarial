import type { DemoData, Proyecto, Rubro, SolicitudCompra } from "./types";

/** Valor numérico seguro: NaN, Infinity o no numérico → 0. */
export function safe(n: unknown): number {
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}

/**
 * Porcentaje protegido contra división por cero.
 * Devuelve null cuando el denominador es 0, negativo o inválido (se muestra como "—").
 */
export function pct(numerador: number, denominador: number): number | null {
  const d = safe(denominador);
  if (d <= 0) return null;
  return (safe(numerador) / d) * 100;
}

export interface Resumen {
  inicial: number;
  adiciones: number;
  /** Presupuesto actualizado = inicial + adiciones */
  actualizado: number;
  ejecutado: number;
  comprometido: number;
  /** Saldo disponible = actualizado − ejecutado − comprometido */
  saldo: number;
  /** Ejecución / actualizado × 100 (null si actualizado ≤ 0) */
  pctEjecucion: number | null;
  /** (Ejecutado + comprometido) / actualizado × 100 */
  pctComprometidoTotal: number | null;
  alertas: string[];
}

export function construirResumen(inicial: number, adiciones: number, ejecutado: number, comprometido: number): Resumen {
  const i = safe(inicial);
  const a = safe(adiciones);
  const e = safe(ejecutado);
  const c = safe(comprometido);
  const actualizado = i + a;
  const saldo = actualizado - e - c;
  const alertas: string[] = [];
  if (actualizado < 0) alertas.push("Presupuesto actualizado negativo: revisar modificaciones");
  if (actualizado <= 0 && (e > 0 || c > 0)) alertas.push("Hay ejecución o compromisos sin presupuesto aprobado");
  if (e < 0 || c < 0) alertas.push("Valores ejecutados o comprometidos negativos");
  if (actualizado > 0 && e > actualizado) alertas.push("Sobreejecución: lo ejecutado supera el presupuesto");
  else if (saldo < 0) alertas.push("Sobrecompromiso: ejecutado + comprometido supera el presupuesto");
  return {
    inicial: i,
    adiciones: a,
    actualizado,
    ejecutado: e,
    comprometido: c,
    saldo,
    pctEjecucion: pct(e, actualizado),
    pctComprometidoTotal: pct(e + c, actualizado),
    alertas,
  };
}

const sum = (xs: number[]) => xs.reduce((acc, x) => acc + safe(x), 0);

/** Compras que generan compromiso (aprobadas, aún no ejecutadas). */
export const compraComprometida = (c: SolicitudCompra) => c.estado === "Aprobada";
/** Compras que ya se causaron como ejecución. */
export const compraEjecutada = (c: SolicitudCompra) => c.estado === "Ejecutada";

export function resumenRubro(data: DemoData, proyecto: Proyecto, rubro: Rubro): Resumen {
  const cod = proyecto.codigo;
  const inicial = safe(proyecto.presupuestoInicial[rubro]);
  const adiciones = sum(proyecto.modificaciones.filter((m) => m.rubro === rubro).map((m) => m.valor));
  const ejecutado =
    sum(data.ejecuciones.filter((e) => e.proyecto === cod && e.rubro === rubro).map((e) => e.valor)) +
    sum(data.compras.filter((c) => c.proyecto === cod && c.rubro === rubro && compraEjecutada(c)).map((c) => c.valor));
  const comprometido =
    sum(data.compromisos.filter((c) => c.proyecto === cod && c.rubro === rubro).map((c) => c.valor)) +
    sum(data.compras.filter((c) => c.proyecto === cod && c.rubro === rubro && compraComprometida(c)).map((c) => c.valor));
  return construirResumen(inicial, adiciones, ejecutado, comprometido);
}

export function rubrosDeProyecto(data: DemoData, proyecto: Proyecto): Rubro[] {
  const set = new Set<Rubro>([...data.rubros, ...Object.keys(proyecto.presupuestoInicial)]);
  return [...set];
}

export function resumenProyecto(data: DemoData, proyecto: Proyecto): Resumen {
  const parts = rubrosDeProyecto(data, proyecto).map((r) => resumenRubro(data, proyecto, r));
  return agregar(parts);
}

export function agregar(parts: Resumen[]): Resumen {
  return construirResumen(
    sum(parts.map((p) => p.inicial)),
    sum(parts.map((p) => p.adiciones)),
    sum(parts.map((p) => p.ejecutado)),
    sum(parts.map((p) => p.comprometido)),
  );
}

export function resumenPortafolio(data: DemoData, codigos?: string[]): Resumen {
  const proyectos = codigos ? data.proyectos.filter((p) => codigos.includes(p.codigo)) : data.proyectos;
  return agregar(proyectos.map((p) => resumenProyecto(data, p)));
}

export const ESTADOS_INACTIVOS = ["Finalizado", "Suspendido"];
export const esActivo = (p: Proyecto) => !ESTADOS_INACTIVOS.includes(p.estado);

export function estaAtrasada(vencimiento: string, estado: string, fechaCorte: string): boolean {
  return estado !== "Completada" && vencimiento < fechaCorte;
}

export interface Indicadores {
  proyectosActivos: number;
  totalProyectos: number;
  portafolio: Resumen;
  comprasPendientes: number;
  valorComprasPendientes: number;
  actividadesAtrasadas: number;
  actividadesAbiertas: number;
}

export function indicadores(data: DemoData): Indicadores {
  const pendientes = data.compras.filter((c) => c.estado === "Pendiente de aprobación");
  return {
    proyectosActivos: data.proyectos.filter(esActivo).length,
    totalProyectos: data.proyectos.length,
    portafolio: resumenPortafolio(data),
    comprasPendientes: pendientes.length,
    valorComprasPendientes: sum(pendientes.map((c) => c.valor)),
    actividadesAtrasadas: data.actividades.filter((a) => estaAtrasada(a.vencimiento, a.estado, data.fechaCorte)).length,
    actividadesAbiertas: data.actividades.filter((a) => a.estado !== "Completada").length,
  };
}

/** Fecha en que una compra pasó a "Ejecutada" (último registro del historial). */
export function fechaEjecucionCompra(c: SolicitudCompra): string {
  const h = [...c.historial].reverse().find((x) => x.estado === "Ejecutada");
  return h?.fecha ?? c.fecha;
}

export interface PuntoMensual {
  mes: string; // YYYY-MM
  ejecutado: number;
  acumulado: number;
}

/** Ejecución mensual del portafolio (o de un proyecto) a partir de ejecuciones + compras ejecutadas. */
export function evolucionMensual(data: DemoData, anio = data.fechaCorte.slice(0, 4), proyecto?: string): PuntoMensual[] {
  const porMes = new Map<string, number>();
  for (let m = 1; m <= 12; m++) porMes.set(`${anio}-${String(m).padStart(2, "0")}`, 0);
  const add = (fecha: string, valor: number) => {
    const k = fecha.slice(0, 7);
    if (porMes.has(k)) porMes.set(k, (porMes.get(k) ?? 0) + safe(valor));
  };
  data.ejecuciones.filter((e) => !proyecto || e.proyecto === proyecto).forEach((e) => add(e.fecha, e.valor));
  data.compras
    .filter((c) => compraEjecutada(c) && (!proyecto || c.proyecto === proyecto))
    .forEach((c) => add(fechaEjecucionCompra(c), c.valor));
  const corte = data.fechaCorte.slice(0, 7);
  let acc = 0;
  return [...porMes.entries()]
    .filter(([mes]) => mes <= corte)
    .map(([mes, v]) => {
      acc += v;
      return { mes, ejecutado: v, acumulado: acc };
    });
}

/** Saldo disponible del rubro al que pertenece una compra (antes de aprobarla). */
export function saldoParaCompra(data: DemoData, compra: SolicitudCompra): number | null {
  const p = data.proyectos.find((x) => x.codigo === compra.proyecto);
  if (!p) return null;
  return resumenRubro(data, p, compra.rubro).saldo;
}

/** Transiciones permitidas en el flujo simulado de compras. */
export const TRANSICIONES_COMPRA: Record<string, { a: string; etiqueta: string }[]> = {
  Borrador: [{ a: "Pendiente de aprobación", etiqueta: "Enviar a aprobación" }],
  "Pendiente de aprobación": [
    { a: "Aprobada", etiqueta: "Aprobar" },
    { a: "Rechazada", etiqueta: "Rechazar" },
  ],
  Aprobada: [{ a: "Ejecutada", etiqueta: "Registrar como ejecutada" }],
  Rechazada: [{ a: "Borrador", etiqueta: "Devolver a borrador" }],
  Ejecutada: [],
};

export interface ValidacionTransicion {
  ok: boolean;
  motivo?: string;
}

export function validarTransicion(data: DemoData, compra: SolicitudCompra, destino: string): ValidacionTransicion {
  const permitidas = TRANSICIONES_COMPRA[compra.estado] ?? [];
  if (!permitidas.some((t) => t.a === destino)) return { ok: false, motivo: "Transición no permitida en el flujo" };
  if (safe(compra.valor) <= 0) return { ok: false, motivo: "El valor de la solicitud debe ser mayor que cero" };
  if (destino === "Aprobada") {
    const saldo = saldoParaCompra(data, compra);
    if (saldo === null) return { ok: false, motivo: "La solicitud no está asociada a un proyecto válido" };
    if (compra.valor > saldo)
      return { ok: false, motivo: "Saldo disponible insuficiente en el rubro para aprobar esta solicitud" };
  }
  return { ok: true };
}

/** Distribución estándar usada al crear proyectos demostrativos. */
export const DISTRIBUCION_ESTANDAR: Record<string, number> = {
  Materiales: 0.37,
  "Mano de obra": 0.24,
  "Equipos y maquinaria": 0.11,
  Subcontratos: 0.2,
  "Gastos generales": 0.08,
};

export function distribuirPresupuesto(total: number, rubros: string[]): Record<string, number> {
  const t = Math.max(0, Math.round(safe(total)));
  const out: Record<string, number> = {};
  let asignado = 0;
  rubros.forEach((r, i) => {
    if (i === rubros.length - 1) out[r] = t - asignado;
    else {
      const v = Math.round((t * (DISTRIBUCION_ESTANDAR[r] ?? 1 / rubros.length)) / 100_000) * 100_000;
      out[r] = v;
      asignado += v;
    }
  });
  // la diferencia de redondeo se asigna al primer rubro
  const diff = t - Object.values(out).reduce((a, b) => a + b, 0);
  if (rubros[0]) out[rubros[0]] += diff;
  return out;
}
