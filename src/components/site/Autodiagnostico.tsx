"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw } from "lucide-react";
import { AREAS, ESCALA, TOTAL_PREGUNTAS, calcular, type Respuestas } from "@/lib/autodiagnostico";
import { Button, buttonClass } from "@/components/ui/Button";
import { diagnosticoHref } from "@/components/site/ServicePage";

export function Autodiagnostico() {
  const [paso, setPaso] = useState(0); // índice de área; AREAS.length = resultados
  const [resp, setResp] = useState<Respuestas>({});
  const [copiado, setCopiado] = useState(false);

  const respondidas = Object.keys(resp).length;
  const area = AREAS[paso];
  const completa = area ? area.preguntas.every((p) => resp[p.id] !== undefined) : true;
  const resultado = calcular(resp);

  const copiar = async () => {
    const txt = [
      `Autodiagnóstico digital Control360 — Nivel: ${resultado.nivel.nombre} (${resultado.general}/100)`,
      ...resultado.areas.map((r) => `${r.area.nombre}: ${r.puntaje}/100`),
      ...resultado.prioridades.map((p, i) => `Prioridad ${i + 1}: ${p.area.recomendacion}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(txt);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <div className="rounded-3xl border border-line bg-white p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4 text-xs text-ink-soft">
        <span>{paso < AREAS.length ? `Área ${paso + 1} de ${AREAS.length}` : "Resultados"}</span>
        <span className="tnum">{respondidas} de {TOTAL_PREGUNTAS} respuestas</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={respondidas} aria-valuemin={0} aria-valuemax={TOTAL_PREGUNTAS} aria-label="Avance">
        <div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${(respondidas / TOTAL_PREGUNTAS) * 100}%` }} />
      </div>

      {area ? (
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-navy-900">{area.nombre}</h3>
          <ol className="mt-6 space-y-6">
            {area.preguntas.map((p, i) => (
              <li key={p.id}>
                <fieldset>
                  <legend className="text-sm font-medium text-navy-900">{i + 1}. {p.texto}</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {ESCALA.map((e) => (
                      <label key={e.valor} className={`flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2.5 text-center text-sm transition-colors ${resp[p.id] === e.valor ? "border-teal-500 bg-teal-50 font-medium text-navy-900 ring-1 ring-teal-500" : "border-line text-ink-soft hover:border-line-strong"}`}>
                        <input type="radio" name={p.id} value={e.valor} checked={resp[p.id] === e.valor} onChange={() => setResp((r) => ({ ...r, [p.id]: e.valor }))} className="sr-only" />
                        {e.etiqueta}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={() => setPaso((p) => Math.max(0, p - 1))} disabled={paso === 0}><ArrowLeft className="h-4 w-4" aria-hidden="true" />Anterior</Button>
            <Button onClick={() => setPaso((p) => p + 1)} disabled={!completa}>
              {paso === AREAS.length - 1 ? "Ver resultados" : "Siguiente"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-8" aria-live="polite">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Nivel de madurez</div>
              <div className="mt-2 text-4xl font-semibold tracking-tight text-navy-900">{resultado.nivel.nombre}</div>
              <div className="tnum mt-1 text-sm text-ink-soft">{resultado.general} de 100 puntos</div>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{resultado.nivel.descripcion}</p>
            </div>
            <ul className="space-y-4">
              {resultado.areas.map((r) => (
                <li key={r.area.id}>
                  <div className="flex justify-between text-sm"><span className="text-navy-900">{r.area.nombre}</span><span className="tnum font-medium text-navy-900">{r.puntaje}</span></div>
                  <div className="mt-1.5 h-2 rounded-full bg-mist">
                    <div className={`h-2 rounded-full ${r.puntaje < 35 ? "bg-bad" : r.puntaje < 60 ? "bg-serie-comprometido" : "bg-serie-ejecutado"}`} style={{ width: `${Math.max(2, r.puntaje)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {resultado.prioridades.length > 0 && (
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-navy-900">Por dónde empezar</h3>
              <ol className="mt-4 grid gap-4 md:grid-cols-2">
                {resultado.prioridades.map((p, i) => (
                  <li key={p.area.id} className="rounded-2xl border border-line p-5">
                    <div className="text-xs font-semibold text-teal-600">Prioridad {i + 1} · {p.area.nombre}</div>
                    <p className="mt-2 text-sm text-navy-900">{p.area.recomendacion}</p>
                    <Link href={p.area.servicio.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-teal-600">
                      Ver {p.area.servicio.titulo} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href={diagnosticoHref(resultado.prioridades[0]?.area.servicio.necesidad ?? "Control de proyectos")} className={buttonClass("primary", "md")}>
              Solicitar un diagnóstico completo <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Button variant="secondary" onClick={copiar}>{copiado ? <><Check className="h-4 w-4" />Copiado</> : <><Copy className="h-4 w-4" />Copiar resultados</>}</Button>
            <Button variant="ghost" onClick={() => { setResp({}); setPaso(0); }}><RotateCcw className="h-4 w-4" aria-hidden="true" />Repetir</Button>
          </div>
          <p className="mt-4 text-xs text-ink-faint">Resultado orientativo calculado en tu navegador. Tus respuestas no se envían ni se guardan.</p>
        </div>
      )}
    </div>
  );
}
