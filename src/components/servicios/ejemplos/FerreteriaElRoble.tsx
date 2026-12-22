"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Minus, Plus, Search, Trash2 } from "lucide-react";

/* Ejemplo de sitio con cotizador para un negocio FICTICIO. Productos y precios de ejemplo. */

const C = { fondo: "#1C1F24", panel: "#262A31", texto: "#F4F1EA", suave: "#A9A59C", acento: "#F2B33D", linea: "#353A42" };

interface Producto { id: string; nombre: string; categoria: string; unidad: string; precio: number }

const PRODUCTOS: Producto[] = [
  { id: "p1", nombre: "Cemento gris uso general", categoria: "Obra gris", unidad: "bulto 50 kg", precio: 32000 },
  { id: "p2", nombre: "Varilla corrugada 1/2\"", categoria: "Obra gris", unidad: "unidad 6 m", precio: 24500 },
  { id: "p3", nombre: "Bloque de arcilla N.º 5", categoria: "Obra gris", unidad: "unidad", precio: 1900 },
  { id: "p4", nombre: "Arena de río", categoria: "Obra gris", unidad: "m³", precio: 95000 },
  { id: "p5", nombre: "Tubo PVC sanitario 4\"", categoria: "Plomería", unidad: "unidad 6 m", precio: 68000 },
  { id: "p6", nombre: "Codo PVC presión 1/2\"", categoria: "Plomería", unidad: "unidad", precio: 1200 },
  { id: "p7", nombre: "Grifería lavamanos", categoria: "Plomería", unidad: "unidad", precio: 89000 },
  { id: "p8", nombre: "Cable THHN calibre 12", categoria: "Eléctricos", unidad: "rollo 100 m", precio: 185000 },
  { id: "p9", nombre: "Toma doble con polo a tierra", categoria: "Eléctricos", unidad: "unidad", precio: 9800 },
  { id: "p10", nombre: "Bombillo LED 12 W", categoria: "Eléctricos", unidad: "unidad", precio: 7500 },
  { id: "p11", nombre: "Pintura vinilo tipo 1 blanca", categoria: "Pinturas", unidad: "galón", precio: 78000 },
  { id: "p12", nombre: "Rodillo de felpa 9\"", categoria: "Pinturas", unidad: "unidad", precio: 16500 },
];

const IVA = 0.19;
const cop = (v: number) => `$ ${Math.round(v).toLocaleString("es-CO")}`;

export function FerreteriaElRoble() {
  const [cat, setCat] = useState("Todos");
  const [q, setQ] = useState("");
  const [lista, setLista] = useState<Record<string, number>>({});
  const [copiado, setCopiado] = useState(false);

  const categorias = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
  const visibles = PRODUCTOS.filter((p) => (cat === "Todos" || p.categoria === cat) && p.nombre.toLowerCase().includes(q.trim().toLowerCase()));

  const items = useMemo(() => Object.entries(lista).map(([id, cant]) => ({ p: PRODUCTOS.find((x) => x.id === id)!, cant })).filter((x) => x.cant > 0), [lista]);
  const subtotal = items.reduce((a, x) => a + x.p.precio * x.cant, 0);
  const iva = subtotal * IVA;

  const cambiar = (id: string, delta: number) => setLista((l) => ({ ...l, [id]: Math.max(0, Math.min(999, (l[id] ?? 0) + delta)) }));

  const texto = () =>
    ["Cotización Ferretería El Roble (ejemplo)", ...items.map((x) => `- ${x.cant} × ${x.p.nombre} (${x.p.unidad}): ${cop(x.p.precio * x.cant)}`), `Subtotal: ${cop(subtotal)}`, `IVA 19 %: ${cop(iva)}`, `Total: ${cop(subtotal + iva)}`].join("\n");

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto());
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <div style={{ background: C.fondo, color: C.texto }} className="min-h-screen">
      <header className="border-b" style={{ borderColor: C.linea }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded" style={{ background: C.acento, color: C.fondo }}>R</span>
            El Roble
          </span>
          <a href="#cotizador" className="rounded px-4 py-2 text-sm font-bold" style={{ background: C.acento, color: C.fondo }}>Cotizar ahora</a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="max-w-3xl text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl">
          Arma tu lista de materiales y recibe la cotización <span style={{ color: C.acento }}>en minutos.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg" style={{ color: C.suave }}>Obra gris, plomería, eléctricos y pinturas. Elige lo que necesitas y te calculamos el total con IVA.</p>
      </section>

      <section id="cotizador" className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Buscar producto</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: C.suave }} aria-hidden="true" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar producto" className="h-11 w-full rounded border pl-9 pr-3 text-sm outline-none" style={{ background: C.panel, borderColor: C.linea, color: C.texto }} />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Categorías">
            {categorias.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className="rounded px-3 py-1.5 text-sm font-semibold" style={cat === c ? { background: C.acento, color: C.fondo } : { background: C.panel, color: C.suave }}>
                {c}
              </button>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {visibles.map((p) => (
              <li key={p.id} className="flex flex-col rounded-lg border p-4" style={{ background: C.panel, borderColor: C.linea }}>
                <span className="text-xs uppercase tracking-wider" style={{ color: C.suave }}>{p.categoria}</span>
                <span className="mt-1 font-semibold">{p.nombre}</span>
                <span className="text-sm" style={{ color: C.suave }}>{p.unidad}</span>
                <div className="mt-4 flex items-center justify-between">
                  <span className="tnum font-bold" style={{ color: C.acento }}>{cop(p.precio)}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => cambiar(p.id, -1)} disabled={!lista[p.id]} aria-label={`Quitar ${p.nombre}`} className="flex h-8 w-8 items-center justify-center rounded disabled:opacity-30" style={{ background: C.linea }}><Minus className="h-4 w-4" /></button>
                    <span className="tnum w-8 text-center text-sm" aria-live="polite">{lista[p.id] ?? 0}</span>
                    <button type="button" onClick={() => cambiar(p.id, 1)} aria-label={`Agregar ${p.nombre}`} className="flex h-8 w-8 items-center justify-center rounded" style={{ background: C.acento, color: C.fondo }}><Plus className="h-4 w-4" /></button>
                  </div>
                </div>
              </li>
            ))}
            {visibles.length === 0 && <li className="py-10 text-center text-sm sm:col-span-2" style={{ color: C.suave }}>Sin resultados.</li>}
          </ul>
        </div>

        <aside className="h-fit rounded-lg border p-6 lg:sticky lg:top-14" style={{ background: C.panel, borderColor: C.linea }}>
          <h2 className="text-lg font-black uppercase">Tu cotización</h2>
          {items.length === 0 ? (
            <p className="mt-4 text-sm" style={{ color: C.suave }}>Agrega productos con el botón +.</p>
          ) : (
            <>
              <ul className="mt-4 divide-y text-sm" style={{ borderColor: C.linea }}>
                {items.map(({ p, cant }) => (
                  <li key={p.id} className="flex items-center gap-2 py-2.5" style={{ borderColor: C.linea }}>
                    <span className="flex-1"><span className="tnum font-semibold">{cant} ×</span> {p.nombre}</span>
                    <span className="tnum">{cop(p.precio * cant)}</span>
                    <button type="button" onClick={() => setLista((l) => ({ ...l, [p.id]: 0 }))} aria-label={`Eliminar ${p.nombre}`} style={{ color: C.suave }}><Trash2 className="h-4 w-4" /></button>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-1.5 border-t pt-4 text-sm" style={{ borderColor: C.linea }}>
                <div className="flex justify-between"><dt style={{ color: C.suave }}>Subtotal</dt><dd className="tnum">{cop(subtotal)}</dd></div>
                <div className="flex justify-between"><dt style={{ color: C.suave }}>IVA 19 %</dt><dd className="tnum">{cop(iva)}</dd></div>
                <div className="flex justify-between pt-2 text-lg font-black"><dt>Total</dt><dd className="tnum" style={{ color: C.acento }}>{cop(subtotal + iva)}</dd></div>
              </dl>
              <button type="button" onClick={copiar} className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded text-sm font-bold" style={{ background: C.acento, color: C.fondo }}>
                {copiado ? <><Check className="h-4 w-4" />Copiada</> : <><Copy className="h-4 w-4" />Copiar cotización</>}
              </button>
            </>
          )}
          <p className="mt-4 text-xs" style={{ color: C.suave }}>
            Productos y precios de ejemplo. En el sitio real la cotización se registra automáticamente y llega al asesor por correo o WhatsApp.
          </p>
        </aside>
      </section>

      <footer className="border-t px-5 py-8 text-center text-xs" style={{ borderColor: C.linea, color: C.suave }}>
        Ferretería El Roble es un negocio ficticio creado como ejemplo de diseño por Control360.
      </footer>
    </div>
  );
}
