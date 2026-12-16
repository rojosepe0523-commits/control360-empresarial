const nf0 = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("es-CO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Valor completo en pesos: $ 1.234.567.890 */
export function cop(v: number): string {
  if (!Number.isFinite(v)) return "—";
  return `${v < 0 ? "−" : ""}$ ${nf0.format(Math.abs(v))}`;
}

/** Valor en millones de pesos: $ 13.250 M */
export function millones(v: number, decimales = 0): string {
  if (!Number.isFinite(v)) return "—";
  const m = Math.abs(v) / 1_000_000;
  const txt = decimales > 0 ? nf1.format(m) : nf0.format(m);
  return `${v < 0 ? "−" : ""}$ ${txt} M`;
}

/** Porcentaje; null → "—" (división por cero o dato no disponible). */
export function porcentaje(v: number | null, decimales = 1): string {
  if (v === null || !Number.isFinite(v)) return "—";
  return `${v.toLocaleString("es-CO", { minimumFractionDigits: decimales, maximumFractionDigits: decimales })} %`;
}

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

export function fecha(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}/.test(iso)) return iso || "—";
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${MESES[m - 1]} ${y}`;
}

export function mesCorto(yyyymm: string): string {
  const [, m] = yyyymm.split("-").map(Number);
  return MESES[m - 1] ?? yyyymm;
}
