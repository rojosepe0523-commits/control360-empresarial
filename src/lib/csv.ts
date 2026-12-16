/** Genera CSV compatible con Excel en español (separador ";" y BOM UTF-8). */
export function toCSV(headers: string[], rows: (string | number | null | undefined)[][]): string {
  const esc = (v: string | number | null | undefined) => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers, ...rows].map((r) => r.map(esc).join(";")).join("\r\n");
}

export function descargarCSV(nombre: string, headers: string[], rows: (string | number | null | undefined)[][]) {
  const blob = new Blob(["﻿" + toCSV(headers, rows)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre.endsWith(".csv") ? nombre : `${nombre}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Valor numérico para CSV con coma decimal (Excel es-CO). */
export function numCSV(v: number | null, decimales = 0): string {
  if (v === null || !Number.isFinite(v)) return "";
  return v.toFixed(decimales).replace(".", ",");
}
