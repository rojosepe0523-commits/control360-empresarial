/**
 * Herramientas de la página "Consultoría SAP y gobierno de datos":
 *  - Matriz de segregación de funciones (SoD) con reglas de conflicto típicas de compras y pagos.
 *  - Análisis de calidad de datos para archivos CSV (se procesa solo en el navegador).
 */

/* ---------------------------------------------------------------- Segregación de funciones */

export interface Funcion {
  id: string;
  nombre: string;
  transaccion: string; // transacción estándar de SAP de referencia
}

export const FUNCIONES: Funcion[] = [
  { id: "proveedor", nombre: "Crear o modificar proveedores", transaccion: "XK01 / XK02" },
  { id: "pedido", nombre: "Crear pedidos de compra", transaccion: "ME21N" },
  { id: "liberar", nombre: "Liberar (aprobar) pedidos", transaccion: "ME29N" },
  { id: "entrada", nombre: "Registrar entrada de mercancía", transaccion: "MIGO" },
  { id: "factura", nombre: "Registrar facturas de proveedor", transaccion: "MIRO" },
  { id: "pago", nombre: "Ejecutar pagos", transaccion: "F110" },
  { id: "usuarios", nombre: "Administrar usuarios y roles", transaccion: "SU01 / PFCG" },
];

export interface ReglaSoD {
  a: string;
  b: string;
  riesgo: "Crítico" | "Alto" | "Medio";
  descripcion: string;
}

export const REGLAS_SOD: ReglaSoD[] = [
  { a: "proveedor", b: "pago", riesgo: "Crítico", descripcion: "Podría crear un proveedor ficticio y pagarle." },
  { a: "proveedor", b: "factura", riesgo: "Alto", descripcion: "Podría registrar facturas a un proveedor que él mismo creó o modificó." },
  { a: "pedido", b: "liberar", riesgo: "Alto", descripcion: "Aprueba sus propias compras." },
  { a: "factura", b: "pago", riesgo: "Alto", descripcion: "Registra y paga la misma factura sin control de un tercero." },
  { a: "entrada", b: "factura", riesgo: "Medio", descripcion: "Puede cuadrar la recepción con la factura sin verificación independiente." },
  { a: "pedido", b: "entrada", riesgo: "Medio", descripcion: "Compra y recibe la misma mercancía." },
  { a: "usuarios", b: "pago", riesgo: "Crítico", descripcion: "Puede darse permisos a sí mismo y ejecutar pagos." },
  { a: "usuarios", b: "proveedor", riesgo: "Alto", descripcion: "Puede asignarse funciones de maestro de proveedores." },
];

export type Asignaciones = Record<string, string[]>; // usuario → funciones

export const USUARIOS_DEMO: Asignaciones = {
  "Analista de compras 1": ["pedido", "entrada"],
  "Analista de compras 2": ["pedido", "liberar"],
  "Jefe de compras": ["liberar"],
  "Auxiliar contable": ["factura", "proveedor"],
  "Tesorería": ["pago"],
  "Soporte de sistemas": ["usuarios", "pago"],
};

export interface Conflicto {
  usuario: string;
  regla: ReglaSoD;
}

export function detectarConflictos(asig: Asignaciones): Conflicto[] {
  const out: Conflicto[] = [];
  for (const [usuario, fs] of Object.entries(asig)) {
    for (const regla of REGLAS_SOD) if (fs.includes(regla.a) && fs.includes(regla.b)) out.push({ usuario, regla });
  }
  const orden = { Crítico: 0, Alto: 1, Medio: 2 };
  return out.sort((x, y) => orden[x.regla.riesgo] - orden[y.regla.riesgo]);
}

/* ---------------------------------------------------------------- Calidad de datos */

export function parseCSV(texto: string): { encabezados: string[]; filas: string[][]; separador: string } {
  const limpio = texto.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").trim();
  const primera = limpio.split("\n")[0] ?? "";
  const separador = [";", ",", "\t"].sort((a, b) => primera.split(b).length - primera.split(a).length)[0];
  const filas: string[][] = [];
  let fila: string[] = [];
  let campo = "";
  let comillas = false;
  for (let i = 0; i < limpio.length; i++) {
    const ch = limpio[i];
    if (comillas) {
      if (ch === '"' && limpio[i + 1] === '"') { campo += '"'; i++; }
      else if (ch === '"') comillas = false;
      else campo += ch;
    } else if (ch === '"') comillas = true;
    else if (ch === separador) { fila.push(campo); campo = ""; }
    else if (ch === "\n") { fila.push(campo); filas.push(fila); fila = []; campo = ""; }
    else campo += ch;
  }
  fila.push(campo);
  filas.push(fila);
  const [encabezados = [], ...resto] = filas;
  return { encabezados: encabezados.map((h) => h.trim()), filas: resto.filter((f) => f.some((c) => c.trim() !== "")), separador };
}

export type TipoDetectado = "correo" | "nit" | "teléfono" | "fecha" | "número" | "texto";

export interface CalidadColumna {
  columna: string;
  tipo: TipoDetectado;
  vacios: number;
  invalidos: number;
  espacios: number;
  distintos: number;
  ejemplosInvalidos: string[];
}

export interface ResultadoCalidad {
  filas: number;
  columnas: number;
  duplicadosExactos: number;
  clave: string | null;
  duplicadosClave: { valor: string; veces: number }[];
  porColumna: CalidadColumna[];
  puntaje: number; // 0–100
}

const PATRONES: Record<Exclude<TipoDetectado, "texto">, RegExp> = {
  correo: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  nit: /^\d{6,10}(-\d)?$/,
  teléfono: /^(\+?57)?\s?3\d{9}$|^\d{7,10}$/,
  fecha: /^(\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4})$/,
  número: /^-?\d+([.,]\d+)?$/,
};

function detectarTipo(nombre: string, valores: string[]): TipoDetectado {
  const n = nombre.toLowerCase();
  if (/correo|email|e-mail/.test(n)) return "correo";
  if (/\bnit\b|documento|identificaci/.test(n)) return "nit";
  if (/tel[eé]fono|celular|m[oó]vil/.test(n)) return "teléfono";
  if (/fecha/.test(n)) return "fecha";
  const llenos = valores.filter((v) => v.trim());
  if (llenos.length && llenos.filter((v) => PATRONES.número.test(v.trim().replace(/\./g, ""))).length / llenos.length > 0.8) return "número";
  return "texto";
}

function normalizar(v: string, tipo: TipoDetectado) {
  const t = v.trim();
  if (tipo === "nit") return t.replace(/[.\s]/g, "");
  if (tipo === "teléfono") return t.replace(/[\s()-]/g, "");
  if (tipo === "número") return t.replace(/\./g, "");
  return t;
}

export function analizarCalidad(texto: string): ResultadoCalidad {
  const { encabezados, filas } = parseCSV(texto);
  const porColumna: CalidadColumna[] = encabezados.map((col, j) => {
    const valores = filas.map((f) => f[j] ?? "");
    const tipo = detectarTipo(col, valores);
    let vacios = 0, invalidos = 0, espacios = 0;
    const ejemplos: string[] = [];
    for (const v of valores) {
      if (!v.trim()) { vacios++; continue; }
      if (v !== v.trim() || /\s{2,}/.test(v)) espacios++;
      if (tipo !== "texto" && !PATRONES[tipo].test(normalizar(v, tipo))) {
        invalidos++;
        if (ejemplos.length < 3) ejemplos.push(v.trim());
      }
    }
    return { columna: col, tipo, vacios, invalidos, espacios, distintos: new Set(valores.map((v) => v.trim().toLowerCase())).size, ejemplosInvalidos: ejemplos };
  });

  const vistos = new Set<string>();
  let duplicadosExactos = 0;
  for (const f of filas) {
    const k = f.map((c) => c.trim().toLowerCase()).join("\u0001");
    if (vistos.has(k)) duplicadosExactos++;
    else vistos.add(k);
  }

  const idxClave = porColumna.findIndex((c) => c.tipo === "nit") >= 0
    ? porColumna.findIndex((c) => c.tipo === "nit")
    : encabezados.findIndex((h) => /c[oó]digo|\bid\b/i.test(h));
  const conteo = new Map<string, number>();
  if (idxClave >= 0) {
    for (const f of filas) {
      const v = normalizar(f[idxClave] ?? "", porColumna[idxClave].tipo).replace(/-\d$/, "");
      if (v) conteo.set(v, (conteo.get(v) ?? 0) + 1);
    }
  }
  const duplicadosClave = [...conteo.entries()].filter(([, n]) => n > 1).map(([valor, veces]) => ({ valor, veces }));

  const celdas = Math.max(1, filas.length * Math.max(1, encabezados.length));
  const problemas = porColumna.reduce((a, c) => a + c.vacios + c.invalidos + c.espacios * 0.5, 0) + (duplicadosExactos + duplicadosClave.reduce((a, d) => a + d.veces - 1, 0)) * encabezados.length;
  const puntaje = filas.length === 0 ? 0 : Math.max(0, Math.round(100 - (problemas / celdas) * 100));

  return { filas: filas.length, columnas: encabezados.length, duplicadosExactos, clave: idxClave >= 0 ? encabezados[idxClave] : null, duplicadosClave, porColumna, puntaje };
}

export const CSV_EJEMPLO = `Código;Razón social;NIT;Correo;Teléfono;Ciudad;Fecha de creación
P001;Aceros del Valle de Prueba S.A.S.;901.555.777-4;compras@aceros-prueba.co;3001234567;Cali;2025-03-14
P002;Cementos Ficticios Ltda;900111222-3;ventas@cementosficticios;3109876543;Palmira;2025-04-02
P003;Eléctricos Demo S.A.S.;;contacto@electricosdemo.co;602 555 1234;Cali;2025-05-20
P004;  Pinturas Ejemplo  S.A.S.;800333444-1;pinturas@ejemplo.co;3125550000;Yumbo;20/06/2025
P005;Aceros del valle de prueba SAS;901555777;compras@aceros-prueba.co;3001234567;Cali;2025-07-01
P006;Transportes Modelo S.A.S.;12345;info@transportesmodelo.co;;Jamundí;2025-07-15
P007;Ferretería Muestra;900777888-2;ferreteria@muestra.co;3204445566;;fecha pendiente
P002;Cementos Ficticios Ltda;900111222-3;ventas@cementosficticios;3109876543;Palmira;2025-04-02`;
