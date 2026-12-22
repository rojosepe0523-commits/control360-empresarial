import { describe, expect, it } from "vitest";
import { clasificarSolicitud, digitoVerificacionNIT, extraerFactura, resumirReunion } from "@/lib/simulaciones";
import { EJEMPLOS_IA } from "@/components/servicios/ejemplosIA";

describe("clasificador", () => {
  it("identifica compras urgentes", () => {
    const r = clasificarSolicitud("Necesitamos cotización urgente de materiales para la obra, el proveedor no responde.")!;
    expect(r.categoria).toBe("Solicitud de compra");
    expect(r.prioridad).toBe("Alta");
  });
  it("envía a revisión humana si no reconoce la solicitud", () => {
    expect(clasificarSolicitud("Hola, buenos días a todo el equipo de trabajo")!.revisionHumana).toBe(true);
  });
  it("clasifica los ejemplos de la página", () => {
    for (const e of EJEMPLOS_IA.solicitudes) expect(clasificarSolicitud(e.texto)!.categoria).toBe(e.esperado);
  });
});

describe("facturas", () => {
  it("calcula el dígito de verificación del NIT", () => {
    expect(digitoVerificacionNIT("800197268")).toBe(4); // caso de referencia del algoritmo
    expect(digitoVerificacionNIT("901555777")).toBe(4);
  });
  it("extrae y valida la factura de ejemplo", () => {
    const f = extraerFactura(EJEMPLOS_IA.factura);
    expect(f.numero).toBe("FE-2381");
    expect(f.subtotal).toBe(4200000);
    expect(f.iva).toBe(798000);
    expect(f.total).toBe(4893000);
    expect(f.validaciones.every((v) => v.ok)).toBe(true);
  });
});

describe("resumen de reuniones", () => {
  it("extrae decisiones y compromisos con responsable y fecha", () => {
    const r = resumirReunion(EJEMPLOS_IA.reunion);
    expect(r.decisiones.length).toBeGreaterThanOrEqual(1);
    expect(r.compromisos.length).toBeGreaterThanOrEqual(3);
    expect(r.compromisos.every((c) => c.responsable !== "Sin asignar")).toBe(true);
    expect(r.compromisos.filter((c) => c.fecha).length).toBeGreaterThanOrEqual(2);
  });
});
