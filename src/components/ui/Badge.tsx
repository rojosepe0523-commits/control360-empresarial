import type { ReactNode } from "react";

export type Tono = "ok" | "warn" | "bad" | "info" | "neutral" | "teal";

const tonos: Record<Tono, string> = {
  ok: "bg-ok-bg text-ok",
  warn: "bg-warn-bg text-warn",
  bad: "bg-bad-bg text-bad",
  info: "bg-info-bg text-info",
  neutral: "bg-mist text-ink-soft",
  teal: "bg-teal-50 text-teal-600",
};

export function Badge({ tono = "neutral", children, dot = true }: { tono?: Tono; children: ReactNode; dot?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${tonos[tono]}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}

export function tonoProyecto(estado: string): Tono {
  return ({ "En ejecución": "info", "En riesgo": "warn", Planeación: "neutral", Finalizado: "ok", Suspendido: "bad" } as Record<string, Tono>)[estado] ?? "neutral";
}
export function tonoCompra(estado: string): Tono {
  return ({ Borrador: "neutral", "Pendiente de aprobación": "warn", Aprobada: "info", Rechazada: "bad", Ejecutada: "ok" } as Record<string, Tono>)[estado] ?? "neutral";
}
export function tonoActividad(estado: string): Tono {
  return ({ Pendiente: "neutral", "En curso": "info", Bloqueada: "bad", Completada: "ok" } as Record<string, Tono>)[estado] ?? "neutral";
}
export function tonoPrioridad(p: string): Tono {
  return ({ Alta: "bad", Media: "warn", Baja: "neutral" } as Record<string, Tono>)[p] ?? "neutral";
}
