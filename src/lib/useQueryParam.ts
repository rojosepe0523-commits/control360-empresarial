"use client";

import { useEffect, useState } from "react";

/** Lee un parámetro de la URL una sola vez al montar (compatible con exportación estática). */
export function useQueryParam(nombre: string): string | null {
  const [valor, setValor] = useState<string | null>(null);
  useEffect(() => {
    try {
      setValor(new URLSearchParams(window.location.search).get(nombre));
    } catch {
      setValor(null);
    }
  }, [nombre]);
  return valor;
}
