import { describe, expect, it } from "vitest";
import { analizarCalidad, CSV_EJEMPLO, detectarConflictos, parseCSV, USUARIOS_DEMO } from "@/lib/calidad";

describe("segregación de funciones", () => {
  it("detecta los conflictos del escenario de ejemplo, críticos primero", () => {
    const c = detectarConflictos(USUARIOS_DEMO);
    expect(c[0].regla.riesgo).toBe("Crítico");
    expect(c.map((x) => x.usuario)).toEqual(expect.arrayContaining(["Soporte de sistemas", "Analista de compras 2", "Auxiliar contable", "Analista de compras 1"]));
    expect(c.some((x) => x.usuario === "Tesorería")).toBe(false);
  });
  it("sin funciones incompatibles no hay conflictos", () => {
    expect(detectarConflictos({ A: ["pedido"], B: ["liberar"] })).toHaveLength(0);
  });
});

describe("calidad de datos", () => {
  it("lee CSV con comillas y separador automático", () => {
    const r = parseCSV('a,b\n"x, y",2\n');
    expect(r.separador).toBe(",");
    expect(r.filas[0]).toEqual(["x, y", "2"]);
  });
  it("encuentra los problemas del archivo de ejemplo", () => {
    const r = analizarCalidad(CSV_EJEMPLO);
    expect(r.filas).toBe(8);
    expect(r.duplicadosExactos).toBe(1);
    expect(r.clave).toBe("NIT");
    expect(r.duplicadosClave.find((d) => d.valor === "901555777")?.veces).toBe(2);
    const col = (n: string) => r.porColumna.find((c) => c.columna === n)!;
    expect(col("Correo").invalidos).toBe(2);
    expect(col("NIT").vacios).toBe(1);
    expect(col("NIT").invalidos).toBe(1);
    expect(col("Fecha de creación").invalidos).toBe(1);
    expect(col("Razón social").espacios).toBe(1);
    expect(r.puntaje).toBeGreaterThan(0);
    expect(r.puntaje).toBeLessThan(100);
  });
});
