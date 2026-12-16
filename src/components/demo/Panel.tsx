import type { ReactNode } from "react";

export function Panel({ title, description, actions, children, className = "", bodyClass = "p-5" }: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <section className={`min-w-0 rounded-xl border border-line bg-white ${className}`}>
      {(title || actions) && (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            {title && <h2 className="text-[15px] font-semibold text-navy-900">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-ink-soft">{description}</p>}
          </div>
          {actions && <div className="no-print flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  );
}

export interface Kpi {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  tone?: "default" | "warn" | "bad";
}

/** Franja de indicadores (una sola superficie con divisores, en lugar de muchas tarjetas). */
export function KpiStrip({ items, cols = "lg:grid-cols-4" }: { items: Kpi[]; cols?: string }) {
  return (
    <div className={`grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-line gap-px ${cols}`}>
      {items.map((k) => (
        <div key={k.label} className="bg-white px-4 py-4 sm:px-5">
          <div className="text-xs font-medium text-ink-soft">{k.label}</div>
          <div className={`tnum mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl ${k.tone === "bad" ? "text-bad" : k.tone === "warn" ? "text-warn" : "text-navy-900"}`}>
            {k.value}
          </div>
          {k.detail && <div className="mt-1 text-xs text-ink-faint">{k.detail}</div>}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="px-5 py-12 text-center text-sm text-ink-soft">{children}</div>;
}

/** Contenedor de tabla con desplazamiento horizontal en pantallas pequeñas. */
export function TableWrap({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto">{children}</div>;
}

export const th = "whitespace-nowrap px-4 py-2.5 text-left text-xs font-medium text-ink-soft first:pl-5 last:pr-5";
export const td = "px-4 py-3 align-middle first:pl-5 last:pr-5";
export const trow = "border-t border-line hover:bg-mist/60";
