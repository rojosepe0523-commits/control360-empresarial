import { describe, expect, it } from "vitest";
import { demoData } from "@/data/demo-data";
import {
  construirResumen, distribuirPresupuesto, evolucionMensual, indicadores, pct, resumenPortafolio,
  resumenProyecto, resumenRubro, validarTransicion,
} from "@/lib/calc";
import { toCSV } from "@/lib/csv";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

describe("fórmulas presupuestales", () => {
  it("actualizado = inicial + adiciones; saldo = actualizado − ejecutado − comprometido", () => {
    const r = construirResumen(1000, 200, 300, 400);
    expect(r.actualizado).toBe(1200);
    expect(r.saldo).toBe(500);
    expect(r.pctEjecucion).toBeCloseTo(25);
  });
  it("protege divisiones por cero y valores inválidos", () => {
    expect(pct(10, 0)).toBeNull();
    expect(pct(10, -5)).toBeNull();
    const r = construirResumen(0, 0, 50, 0);
    expect(r.pctEjecucion).toBeNull();
    expect(r.alertas.length).toBeGreaterThan(0);
    const n = construirResumen(NaN, Infinity, 10, 0);
    expect(n.actualizado).toBe(0);
  });
  it("detecta sobrecompromiso", () => {
    expect(construirResumen(100, 0, 60, 50).alertas[0]).toMatch(/Sobrecompromiso/);
  });
});

describe("coherencia de los datos ficticios", () => {
  it("tiene cinco proyectos y la suma de rubros coincide con el total por proyecto", () => {
    expect(demoData.proyectos).toHaveLength(5);
    for (const p of demoData.proyectos) {
      const r = resumenProyecto(demoData, p);
      const porRubro = demoData.rubros.map((ru) => resumenRubro(demoData, p, ru));
      expect(sum(porRubro.map((x) => x.ejecutado))).toBe(r.ejecutado);
      expect(r.actualizado).toBe(sum(Object.values(p.presupuestoInicial)) + sum(p.modificaciones.map((m) => m.valor)));
    }
  });
  it("los indicadores del dashboard coinciden con los registros", () => {
    const ind = indicadores(demoData);
    const ejecDirecta =
      sum(demoData.ejecuciones.map((e) => e.valor)) +
      sum(demoData.compras.filter((c) => c.estado === "Ejecutada").map((c) => c.valor));
    const compDirecto =
      sum(demoData.compromisos.map((c) => c.valor)) +
      sum(demoData.compras.filter((c) => c.estado === "Aprobada").map((c) => c.valor));
    expect(ind.portafolio.ejecutado).toBe(ejecDirecta);
    expect(ind.portafolio.comprometido).toBe(compDirecto);
    expect(ind.portafolio.saldo).toBe(ind.portafolio.actualizado - ejecDirecta - compDirecto);
    expect(ind.comprasPendientes).toBe(demoData.compras.filter((c) => c.estado === "Pendiente de aprobación").length);
    expect(ind.proyectosActivos).toBe(4);
    const mensual = evolucionMensual(demoData);
    expect(mensual.at(-1)!.acumulado).toBe(ejecDirecta);
  });
  it("todas las referencias a proyectos y rubros existen", () => {
    const codigos = new Set(demoData.proyectos.map((p) => p.codigo));
    const rubros = new Set(demoData.rubros);
    for (const x of [...demoData.ejecuciones, ...demoData.compromisos, ...demoData.compras]) {
      expect(codigos.has(x.proyecto)).toBe(true);
      expect(rubros.has(x.rubro)).toBe(true);
    }
    for (const a of demoData.actividades) expect(codigos.has(a.proyecto)).toBe(true);
  });
});

describe("flujo simulado de compras", () => {
  it("solo permite transiciones válidas", () => {
    const borrador = demoData.compras.find((c) => c.estado === "Borrador")!;
    expect(validarTransicion(demoData, borrador, "Aprobada").ok).toBe(false);
    expect(validarTransicion(demoData, borrador, "Pendiente de aprobación").ok).toBe(true);
  });
  it("bloquea la aprobación cuando el rubro no tiene saldo", () => {
    const sc = demoData.compras.find((c) => c.numero === "SC-0105")!;
    expect(validarTransicion(demoData, sc, "Aprobada").ok).toBe(false);
  });
});

describe("utilidades", () => {
  it("distribuye el presupuesto sin perder pesos", () => {
    const d = distribuirPresupuesto(1_234_567_891, demoData.rubros);
    expect(sum(Object.values(d))).toBe(1_234_567_891);
  });
  it("genera CSV escapando separadores", () => {
    expect(toCSV(["a", "b"], [["x;y", 1]])).toBe('a;b\r\n"x;y";1');
  });
});
