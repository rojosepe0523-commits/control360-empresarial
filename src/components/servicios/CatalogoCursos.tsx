"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { CURSOS, type Curso } from "@/data/servicios";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Field";
import { buttonClass } from "@/components/ui/Button";
import { diagnosticoHref } from "@/components/site/ServicePage";

const RETOS = [
  { id: "informes", label: "Los informes se arman a mano en Excel", cursos: ["excel-power-bi"] },
  { id: "ia", label: "El equipo no sabe cómo usar la IA con seguridad", cursos: ["ia-generativa-equipos", "seguridad-digital"] },
  { id: "presupuesto", label: "Nos enteramos tarde de las desviaciones del presupuesto", cursos: ["control-proyectos", "excel-power-bi"] },
  { id: "repetitivo", label: "Hay muchas tareas repetitivas de correo y formularios", cursos: ["automatizacion-sin-codigo", "ia-generativa-equipos"] },
  { id: "agentes", label: "Queremos construir automatizaciones con IA propias", cursos: ["agentes-ia", "automatizacion-sin-codigo"] },
  { id: "seguridad", label: "Hemos tenido intentos de fraude por correo", cursos: ["seguridad-digital"] },
];

export function CatalogoCursos() {
  const [area, setArea] = useState("");
  const [nivel, setNivel] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [retos, setRetos] = useState<string[]>([]);
  const [abierto, setAbierto] = useState<Curso | null>(null);

  const recomendados = useMemo(() => {
    const puntaje = new Map<string, number>();
    RETOS.filter((r) => retos.includes(r.id)).forEach((r) => r.cursos.forEach((c, i) => puntaje.set(c, (puntaje.get(c) ?? 0) + (i === 0 ? 2 : 1))));
    return [...puntaje.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => CURSOS.find((c) => c.id === id)!);
  }, [retos]);

  const filtrados = CURSOS.filter(
    (c) => (!area || c.area === area) && (!nivel || c.nivel === nivel) && (!modalidad || c.modalidades.includes(modalidad as never)),
  );

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Recomendador</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy-900">¿Qué le pasa hoy a tu equipo?</h2>
          <p className="mt-2 text-sm text-ink-soft">Marca lo que aplique y te sugerimos por dónde empezar.</p>
          <fieldset className="mt-5 space-y-2">
            <legend className="sr-only">Retos del equipo</legend>
            {RETOS.map((r) => (
              <label key={r.id} className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white px-3 py-2.5 text-sm transition-colors ${retos.includes(r.id) ? "border-teal-500 ring-1 ring-teal-500" : "border-line hover:border-line-strong"}`}>
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-teal-600"
                  checked={retos.includes(r.id)}
                  onChange={(e) => setRetos((x) => (e.target.checked ? [...x, r.id] : x.filter((y) => y !== r.id)))}
                />
                <span className="text-navy-900">{r.label}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6" aria-live="polite">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
            <Sparkles className="h-4 w-4 text-teal-500" aria-hidden="true" /> Ruta sugerida
          </div>
          {recomendados.length === 0 ? (
            <p className="mt-6 text-sm text-ink-soft">Selecciona al menos un reto para ver la ruta sugerida.</p>
          ) : (
            <ol className="mt-5 space-y-3">
              {recomendados.map((c, i) => (
                <li key={c.id}>
                  <button type="button" onClick={() => setAbierto(c)} className="flex w-full items-start gap-4 rounded-xl border border-line p-4 text-left hover:border-teal-500">
                    <span className="tnum flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-white">{i + 1}</span>
                    <span className="flex-1">
                      <span className="block font-medium text-navy-900">{c.titulo}</span>
                      <span className="mt-0.5 block text-xs text-ink-soft">{c.horas} horas · {c.nivel} · {c.modalidades.join(" / ")}</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 text-ink-faint" aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li className="pt-2 text-xs text-ink-faint">
                Total de la ruta: {recomendados.reduce((a, c) => a + c.horas, 0)} horas. Se puede dividir en sesiones cortas.
              </li>
            </ol>
          )}
        </div>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-navy-900">Catálogo de programas</h2>
          <p className="mt-1 text-sm text-ink-soft">{filtrados.length} de {CURSOS.length} programas</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Select value={area} onChange={(e) => setArea(e.target.value)} aria-label="Filtrar por área">
            <option value="">Todas las áreas</option>
            {[...new Set(CURSOS.map((c) => c.area))].map((a) => <option key={a}>{a}</option>)}
          </Select>
          <Select value={nivel} onChange={(e) => setNivel(e.target.value)} aria-label="Filtrar por nivel">
            <option value="">Todos los niveles</option>
            {["Básico", "Intermedio", "Avanzado"].map((a) => <option key={a}>{a}</option>)}
          </Select>
          <Select value={modalidad} onChange={(e) => setModalidad(e.target.value)} aria-label="Filtrar por modalidad">
            <option value="">Todas las modalidades</option>
            {["Presencial", "Virtual", "Híbrida"].map((a) => <option key={a}>{a}</option>)}
          </Select>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((c) => (
          <button key={c.id} type="button" onClick={() => setAbierto(c)} className="flex flex-col rounded-2xl border border-line bg-white p-5 text-left transition-shadow hover:shadow-[0_16px_40px_-20px_rgba(20,43,58,0.35)]">
            <span className="text-xs font-medium text-teal-600">{c.area}</span>
            <span className="mt-2 font-semibold leading-snug text-navy-900">{c.titulo}</span>
            <span className="mt-2 line-clamp-3 text-sm text-ink-soft">{c.objetivo}</span>
            <span className="mt-4 flex flex-wrap items-center gap-2 pt-1 text-xs text-ink-soft md:mt-auto">
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{c.horas} h</span>
              <span className="rounded-full bg-mist px-2 py-0.5">{c.nivel}</span>
              <span>{c.modalidades.join(" · ")}</span>
            </span>
          </button>
        ))}
        {filtrados.length === 0 && <p className="col-span-full py-10 text-center text-sm text-ink-soft">No hay programas con esos filtros.</p>}
      </div>

      <Modal
        open={!!abierto}
        onClose={() => setAbierto(null)}
        size="lg"
        title={abierto?.titulo ?? ""}
        subtitle={abierto ? `${abierto.area} · ${abierto.nivel} · ${abierto.horas} horas · ${abierto.modalidades.join(" / ")}` : undefined}
        footer={abierto && (
          <Link href={diagnosticoHref("Capacitación")} className={buttonClass("primary", "md")}>
            Solicitar este programa <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      >
        {abierto && (
          <div className="space-y-6 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><div className="text-xs font-medium text-ink-faint">Dirigido a</div><p className="mt-1 text-navy-900">{abierto.dirigido}</p></div>
              <div><div className="text-xs font-medium text-ink-faint">Objetivo</div><p className="mt-1 text-navy-900">{abierto.objetivo}</p></div>
            </div>
            <div>
              <h3 className="font-semibold text-navy-900">Contenido</h3>
              <ol className="mt-3 space-y-3">
                {abierto.modulos.map((m, i) => (
                  <li key={m.titulo} className="rounded-lg border border-line p-3">
                    <div className="font-medium text-navy-900">Módulo {i + 1}. {m.titulo}</div>
                    <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-ink-soft">
                      {m.temas.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-navy-900">Entregables</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {abierto.entregables.map((e) => <li key={e} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-600">{e}</li>)}
              </ul>
            </div>
            <p className="text-xs text-ink-faint">El valor depende del número de participantes, la modalidad y la adaptación de los ejercicios. Se cotiza tras el diagnóstico.</p>
          </div>
        )}
      </Modal>
    </>
  );
}
