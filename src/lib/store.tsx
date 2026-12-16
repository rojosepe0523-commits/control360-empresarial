"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import { demoData } from "@/data/demo-data";
import type { Actividad, DemoData, Proyecto, SolicitudCompra } from "./types";
import { validarTransicion } from "./calc";

const STORAGE_KEY = "control360-demo-v1";

type Action =
  | { type: "reset" }
  | { type: "hydrate"; data: DemoData }
  | { type: "addProyecto"; proyecto: Proyecto }
  | { type: "addCompra"; compra: SolicitudCompra }
  | { type: "cambiarEstadoCompra"; numero: string; estado: string; nota: string }
  | { type: "cambiarEstadoActividad"; id: string; estado: string }
  | { type: "addActividad"; actividad: Actividad };

const clone = (d: DemoData): DemoData => JSON.parse(JSON.stringify(d));

function reducer(state: DemoData, action: Action): DemoData {
  switch (action.type) {
    case "reset":
      return clone(demoData);
    case "hydrate":
      return action.data;
    case "addProyecto":
      return { ...state, proyectos: [...state.proyectos, action.proyecto] };
    case "addCompra":
      return { ...state, compras: [action.compra, ...state.compras] };
    case "cambiarEstadoCompra": {
      const compra = state.compras.find((c) => c.numero === action.numero);
      if (!compra || !validarTransicion(state, compra, action.estado).ok) return state;
      return {
        ...state,
        compras: state.compras.map((c) =>
          c.numero === action.numero
            ? {
                ...c,
                estado: action.estado,
                historial: [
                  ...c.historial,
                  { fecha: state.fechaCorte, estado: action.estado, usuario: "Usuario de demostración", nota: action.nota },
                ],
              }
            : c,
        ),
      };
    }
    case "cambiarEstadoActividad":
      return {
        ...state,
        actividades: state.actividades.map((a) => (a.id === action.id ? { ...a, estado: action.estado } : a)),
      };
    case "addActividad":
      return { ...state, actividades: [...state.actividades, action.actividad] };
  }
}

interface Ctx {
  data: DemoData;
  dispatch: (a: Action) => void;
  reset: () => void;
  modificado: boolean;
}

const DemoContext = createContext<Ctx | null>(null);

function esDemoValida(x: unknown): x is DemoData {
  const d = x as DemoData;
  return !!d && Array.isArray(d.proyectos) && Array.isArray(d.compras) && Array.isArray(d.actividades) && Array.isArray(d.ejecuciones);
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, dispatch] = useReducer(reducer, demoData, clone);
  const hidratado = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (esDemoValida(parsed)) dispatch({ type: "hydrate", data: parsed });
      }
    } catch {
      /* almacenamiento no disponible: se trabaja solo en memoria */
    }
    hidratado.current = true;
  }, []);

  useEffect(() => {
    if (!hidratado.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignorar */
    }
  }, [data]);

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignorar */
    }
    dispatch({ type: "reset" });
  }, []);

  const modificado = useMemo(() => JSON.stringify(data) !== JSON.stringify(demoData), [data]);

  return <DemoContext.Provider value={{ data, dispatch, reset, modificado }}>{children}</DemoContext.Provider>;
}

export function useDemo(): Ctx {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo debe usarse dentro de DemoProvider");
  return ctx;
}
