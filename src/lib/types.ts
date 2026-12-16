export type Rubro = string;

export type EstadoProyecto = "Planeación" | "En ejecución" | "En riesgo" | "Suspendido" | "Finalizado";
export const ESTADOS_PROYECTO: EstadoProyecto[] = ["Planeación", "En ejecución", "En riesgo", "Suspendido", "Finalizado"];

export type EstadoCompra = "Borrador" | "Pendiente de aprobación" | "Aprobada" | "Rechazada" | "Ejecutada";
export const ESTADOS_COMPRA: EstadoCompra[] = ["Borrador", "Pendiente de aprobación", "Aprobada", "Rechazada", "Ejecutada"];

export type EstadoActividad = "Pendiente" | "En curso" | "Bloqueada" | "Completada";
export const ESTADOS_ACTIVIDAD: EstadoActividad[] = ["Pendiente", "En curso", "Bloqueada", "Completada"];

export type Prioridad = "Alta" | "Media" | "Baja";
export const PRIORIDADES: Prioridad[] = ["Alta", "Media", "Baja"];

export interface Modificacion {
  id: string;
  fecha: string;
  rubro: Rubro;
  descripcion: string;
  /** Valor en COP. Positivo = adición, negativo = reducción. */
  valor: number;
}

export interface Proyecto {
  codigo: string;
  nombre: string;
  ciudad: string;
  tipo: string;
  responsable: string;
  fechaInicio: string;
  fechaFin: string;
  estado: EstadoProyecto | string;
  /** Avance físico reportado (0–100). Es independiente de la ejecución financiera. */
  avanceFisico: number;
  presupuestoInicial: Record<Rubro, number>;
  modificaciones: Modificacion[];
}

/** Costo causado (ejecución) registrado contra un rubro. */
export interface Ejecucion {
  id: string;
  proyecto: string;
  rubro: Rubro;
  fecha: string;
  concepto: string;
  valor: number;
}

/** Obligación vigente aún no causada (órdenes o contratos firmados). */
export interface Compromiso {
  id: string;
  proyecto: string;
  rubro: Rubro;
  descripcion: string;
  valor: number;
}

export interface HistorialCompra {
  fecha: string;
  estado: EstadoCompra | string;
  usuario: string;
  nota: string;
}

export interface SolicitudCompra {
  numero: string;
  proyecto: string;
  rubro: Rubro;
  solicitante: string;
  descripcion: string;
  valor: number;
  fecha: string;
  estado: EstadoCompra | string;
  historial: HistorialCompra[];
}

export interface Actividad {
  id: string;
  proyecto: string;
  titulo: string;
  responsable: string;
  vencimiento: string;
  prioridad: Prioridad | string;
  estado: EstadoActividad | string;
}

export interface DemoData {
  fechaCorte: string;
  empresa: string;
  rubros: Rubro[];
  proyectos: Proyecto[];
  ejecuciones: Ejecucion[];
  compromisos: Compromiso[];
  compras: SolicitudCompra[];
  actividades: Actividad[];
}
