/**
 * Datos FICTICIOS de una distribuidora para el tablero de ejemplo de BI.
 * Se generan de forma determinista (siempre los mismos valores) para que el tablero sea estable.
 */

export const REGIONES = ["Cali", "Bogotá", "Medellín", "Barranquilla"] as const;
export const LINEAS = ["Construcción", "Ferretería", "Eléctricos", "Acabados"] as const;
export const MESES = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];

export interface FilaVenta {
  mes: string;
  region: (typeof REGIONES)[number];
  linea: (typeof LINEAS)[number];
  ventas: number; // COP
  meta: number; // COP
  costo: number; // COP
  pedidos: number;
}

export interface FilaCartera {
  region: (typeof REGIONES)[number];
  rango: "Al día" | "1–30 días" | "31–60 días" | "61–90 días" | "Más de 90";
  valor: number;
}

function prng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const BASE_REGION: Record<string, number> = { Cali: 1.0, Bogotá: 1.45, Medellín: 1.15, Barranquilla: 0.7 };
const BASE_LINEA: Record<string, { v: number; margen: number }> = {
  Construcción: { v: 210, margen: 0.18 },
  Ferretería: { v: 120, margen: 0.31 },
  Eléctricos: { v: 95, margen: 0.27 },
  Acabados: { v: 80, margen: 0.34 },
};
const ESTACIONAL = [0.82, 0.88, 0.97, 1.0, 1.04, 0.98, 1.0, 1.06, 1.08, 1.1, 1.12, 0.95];

function generar(): { ventas: FilaVenta[]; cartera: FilaCartera[] } {
  const r = prng(2026);
  const ventas: FilaVenta[] = [];
  MESES.forEach((mes, i) => {
    for (const region of REGIONES) {
      for (const linea of LINEAS) {
        const base = BASE_LINEA[linea].v * BASE_REGION[region] * ESTACIONAL[i] * (1 + i * 0.012);
        const v = Math.round(base * (0.9 + r() * 0.2) * 1_000_000 / 100_000) * 100_000;
        const meta = Math.round(base * 1.02 * 1_000_000 / 1_000_000) * 1_000_000;
        const costo = Math.round(v * (1 - BASE_LINEA[linea].margen * (0.92 + r() * 0.16)));
        ventas.push({ mes, region, linea, ventas: v, meta, costo, pedidos: Math.round(v / (2_400_000 + r() * 800_000)) });
      }
    }
  });
  const rangos: FilaCartera["rango"][] = ["Al día", "1–30 días", "31–60 días", "61–90 días", "Más de 90"];
  const pesos = [0.58, 0.22, 0.1, 0.06, 0.04];
  const cartera: FilaCartera[] = [];
  for (const region of REGIONES) {
    const total = 900_000_000 * BASE_REGION[region] * (0.9 + r() * 0.25);
    rangos.forEach((rango, k) => cartera.push({ region, rango, valor: Math.round((total * pesos[k] * (0.8 + r() * 0.4)) / 100_000) * 100_000 }));
  }
  return { ventas, cartera };
}

export const { ventas: VENTAS, cartera: CARTERA } = generar();
