import { describe, expect, it } from "vitest";
import { AREAS, calcular, nivelDe } from "@/lib/autodiagnostico";

const todas = (v: number) => Object.fromEntries(AREAS.flatMap((a) => a.preguntas.map((p) => [p.id, v])));

describe("autodiagnóstico", () => {
  it("calcula extremos", () => {
    expect(calcular(todas(0)).general).toBe(0);
    expect(calcular(todas(3)).general).toBe(100);
    expect(calcular(todas(3)).prioridades).toHaveLength(0);
  });
  it("prioriza las áreas más débiles", () => {
    const r = todas(3);
    for (const p of AREAS.find((a) => a.id === "seguridad")!.preguntas) r[p.id] = 0;
    const res = calcular(r);
    expect(res.prioridades[0].area.id).toBe("seguridad");
    expect(res.general).toBe(80);
  });
  it("asigna niveles por rango", () => {
    expect(nivelDe(20).nombre).toBe("Inicial");
    expect(nivelDe(50).nombre).toBe("En desarrollo");
    expect(nivelDe(70).nombre).toBe("Establecido");
    expect(nivelDe(90).nombre).toBe("Avanzado");
  });
});
