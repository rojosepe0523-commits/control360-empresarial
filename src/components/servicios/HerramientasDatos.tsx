"use client";

import { useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, FileUp, Play, RotateCcw, ShieldAlert, Table2 } from "lucide-react";
import { analizarCalidad, CSV_EJEMPLO, detectarConflictos, FUNCIONES, REGLAS_SOD, USUARIOS_DEMO, type Asignaciones, type ResultadoCalidad } from "@/lib/calidad";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const TONO_RIESGO = { Crítico: "bad", Alto: "warn", Medio: "info" } as const;

export function MatrizSoD() {
  const [asig, setAsig] = useState<Asignaciones>(() => JSON.parse(JSON.stringify(USUARIOS_DEMO)));
  const conflictos = useMemo(() => detectarConflictos(asig), [asig]);
  const conConflicto = new Set(conflictos.map((c) => c.usuario));

  const alternar = (u: string, f: string) =>
    setAsig((a) => ({ ...a, [u]: a[u].includes(f) ? a[u].filter((x) => x !== f) : [...a[u], f] }));

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0 rounded-2xl border border-line bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <div className="text-sm font-semibold text-navy-900">Matriz de usuarios y funciones</div>
          <Button variant="ghost" size="sm" onClick={() => setAsig(JSON.parse(JSON.stringify(USUARIOS_DEMO)))}><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Restablecer</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead>
              <tr className="bg-mist/60">
                <th className="px-4 py-2 text-left text-xs font-medium text-ink-soft">Usuario (rol)</th>
                {FUNCIONES.map((f) => (
                  <th key={f.id} className="px-2 py-2 text-center text-xs font-medium text-ink-soft" title={f.nombre}>
                    <div className="mx-auto max-w-[90px] leading-tight">{f.nombre}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-ink-faint">{f.transaccion}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(asig).map(([u, fs]) => (
                <tr key={u} className="border-t border-line">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2 font-medium text-navy-900">
                      {conConflicto.has(u) ? <ShieldAlert className="h-4 w-4 text-bad" aria-label="Con conflicto" /> : <CheckCircle2 className="h-4 w-4 text-ok" aria-label="Sin conflicto" />}
                      {u}
                    </div>
                  </td>
                  {FUNCIONES.map((f) => (
                    <td key={f.id} className="px-2 py-2.5 text-center">
                      <input type="checkbox" checked={fs.includes(f.id)} onChange={() => alternar(u, f.id)} className="h-4 w-4 accent-teal-600" aria-label={`${u}: ${f.nombre}`} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-line px-5 py-3 text-xs text-ink-faint">Marca o desmarca funciones y observa cómo cambian los conflictos. Usuarios y asignaciones de ejemplo; las transacciones son las estándar de SAP como referencia.</p>
      </div>
      <div className="rounded-2xl border border-line bg-white p-5" aria-live="polite">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-navy-900">Conflictos detectados</div>
          <span className={`tnum rounded-full px-2.5 py-0.5 text-xs font-semibold ${conflictos.length ? "bg-bad-bg text-bad" : "bg-ok-bg text-ok"}`}>{conflictos.length}</span>
        </div>
        {conflictos.length === 0 ? (
          <p className="mt-6 text-sm text-ok">Sin conflictos de segregación de funciones.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {conflictos.map((c, i) => (
              <li key={i} className="rounded-lg border border-line p-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-navy-900">{c.usuario}</span>
                  <Badge tono={TONO_RIESGO[c.regla.riesgo]}>{c.regla.riesgo}</Badge>
                </div>
                <div className="mt-1 text-xs text-ink-soft">
                  {FUNCIONES.find((f) => f.id === c.regla.a)?.nombre} + {FUNCIONES.find((f) => f.id === c.regla.b)?.nombre}
                </div>
                <div className="mt-1 text-xs text-navy-900">{c.regla.descripcion}</div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-ink-faint">{REGLAS_SOD.length} reglas de compras y pagos. En una auditoría real se usa la matriz de la empresa y se revisan también perfiles y objetos de autorización.</p>
      </div>
    </div>
  );
}

export function AnalizadorCalidad() {
  const [texto, setTexto] = useState(CSV_EJEMPLO);
  const [nombre, setNombre] = useState("proveedores-ejemplo.csv");
  const [r, setR] = useState<ResultadoCalidad | null>(null);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const cargar = (file: File | undefined) => {
    setError("");
    setR(null);
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setError("El archivo supera 5 MB. Prueba con una muestra."); return; }
    const reader = new FileReader();
    reader.onload = () => { setTexto(String(reader.result ?? "")); setNombre(file.name); };
    reader.onerror = () => setError("No se pudo leer el archivo.");
    reader.readAsText(file, "utf-8");
  };

  const analizar = () => {
    const res = analizarCalidad(texto);
    if (res.columnas < 2 || res.filas === 0) { setError("No se encontraron columnas y filas. Revisa que el archivo sea CSV con encabezados."); setR(null); return; }
    setError("");
    setR(res);
  };

  const color = (p: number) => (p >= 90 ? "text-ok" : p >= 70 ? "text-warn" : "text-bad");

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
      <div className="rounded-2xl border border-line bg-white p-5">
        <div className="text-sm font-semibold text-navy-900">Archivo a revisar</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <input ref={input} type="file" accept=".csv,text/csv,.txt" className="hidden" onChange={(e) => cargar(e.target.files?.[0])} />
          <Button variant="secondary" onClick={() => input.current?.click()}><FileUp className="h-4 w-4" aria-hidden="true" />Subir CSV</Button>
          <Button variant="ghost" onClick={() => { setTexto(CSV_EJEMPLO); setNombre("proveedores-ejemplo.csv"); setR(null); setError(""); }}><RotateCcw className="h-4 w-4" aria-hidden="true" />Usar ejemplo</Button>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-ink-soft"><Table2 className="h-3.5 w-3.5" aria-hidden="true" />{nombre}</div>
        <label htmlFor="csv-texto" className="sr-only">Contenido del CSV</label>
        <textarea id="csv-texto" rows={9} value={texto} onChange={(e) => { setTexto(e.target.value); setR(null); }} className="mt-2 w-full rounded-xl border border-line-strong p-3 font-mono text-xs leading-relaxed focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20" />
        <Button className="mt-3" onClick={analizar}><Play className="h-4 w-4" aria-hidden="true" />Analizar calidad</Button>
        {error && <p className="mt-3 flex gap-2 text-sm text-bad" role="alert"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />{error}</p>}
        <p className="mt-3 text-xs text-ink-faint">El archivo se analiza solo en tu navegador: no se sube ni se guarda en ningún servidor.</p>
      </div>
      <div className="min-w-0 rounded-2xl border border-line bg-white p-5" aria-live="polite">
        {!r ? (
          <p className="py-16 text-center text-sm text-ink-soft">Sube un CSV o usa el ejemplo y pulsa «Analizar calidad».</p>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-xs text-ink-faint">Puntaje de calidad</div>
                <div className={`tnum text-4xl font-semibold ${color(r.puntaje)}`}>{r.puntaje}<span className="text-lg text-ink-faint">/100</span></div>
              </div>
              <dl className="grid grid-cols-3 gap-4 text-sm">
                <div><dt className="text-xs text-ink-faint">Filas</dt><dd className="tnum font-semibold text-navy-900">{r.filas}</dd></div>
                <div><dt className="text-xs text-ink-faint">Filas repetidas</dt><dd className={`tnum font-semibold ${r.duplicadosExactos ? "text-bad" : "text-navy-900"}`}>{r.duplicadosExactos}</dd></div>
                <div><dt className="text-xs text-ink-faint">{r.clave ? `${r.clave} repetido` : "Clave repetida"}</dt><dd className={`tnum font-semibold ${r.duplicadosClave.length ? "text-bad" : "text-navy-900"}`}>{r.duplicadosClave.length}</dd></div>
              </dl>
            </div>
            {r.duplicadosClave.length > 0 && (
              <p className="mt-3 rounded-lg bg-bad-bg p-2.5 text-xs text-bad">
                Posibles registros duplicados por {r.clave}: {r.duplicadosClave.slice(0, 5).map((d) => `${d.valor} (${d.veces} veces)`).join(", ")}. Suele ocurrir cuando el mismo tercero se crea con otro formato.
              </p>
            )}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead><tr className="text-left text-xs text-ink-faint"><th className="py-2 font-medium">Columna</th><th className="py-2 font-medium">Tipo</th><th className="py-2 text-right font-medium">Vacíos</th><th className="py-2 text-right font-medium">Formato inválido</th><th className="py-2 text-right font-medium">Espacios</th><th className="py-2 pl-3 font-medium">Ejemplos</th></tr></thead>
                <tbody>
                  {r.porColumna.map((c) => (
                    <tr key={c.columna} className="border-t border-line align-top">
                      <td className="py-2 font-medium text-navy-900">{c.columna}</td>
                      <td className="py-2 text-xs text-ink-soft">{c.tipo}</td>
                      <td className={`tnum py-2 text-right ${c.vacios ? "font-semibold text-warn" : "text-ink-faint"}`}>{c.vacios}</td>
                      <td className={`tnum py-2 text-right ${c.invalidos ? "font-semibold text-bad" : "text-ink-faint"}`}>{c.invalidos}</td>
                      <td className={`tnum py-2 text-right ${c.espacios ? "font-semibold text-warn" : "text-ink-faint"}`}>{c.espacios}</td>
                      <td className="py-2 pl-3 text-xs text-ink-soft">{c.ejemplosInvalidos.join(" · ") || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-ink-faint">El tipo de cada columna se deduce por su nombre y contenido (correo, NIT, teléfono, fecha, número). En un proyecto se definen reglas propias por campo y se corrigen los datos en el origen.</p>
          </>
        )}
      </div>
    </div>
  );
}
