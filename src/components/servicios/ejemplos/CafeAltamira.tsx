"use client";

import { useEffect, useState, type FormEvent } from "react";

/* Ejemplo de landing page para un negocio FICTICIO. Ningún dato es real. */

const C = { fondo: "#F6EFE6", texto: "#2B1D14", suave: "#6B5546", acento: "#B4532A", crema: "#EADCC8" };
const serif = { fontFamily: "Georgia, 'Times New Roman', serif" };

const MENU = {
  Café: [
    ["Espresso", "Doble, tueste medio", "6.500"],
    ["Capuchino", "Leche texturizada, canela opcional", "8.500"],
    ["Filtrado V60", "Origen del día, 300 ml", "9.000"],
    ["Cold brew", "Infusión en frío de 18 horas", "10.000"],
  ],
  Comida: [
    ["Pan de bono", "Horneado cada mañana", "4.500"],
    ["Tostada de aguacate", "Pan de masa madre, huevo pochado", "16.000"],
    ["Sándwich de pollo", "Pollo desmechado, queso y pesto", "18.500"],
  ],
  Postres: [
    ["Torta de chocolate", "70 % cacao", "9.500"],
    ["Cheesecake de maracuyá", "Base de galleta y coulis", "11.000"],
    ["Galleta de avena", "Con panela y nueces", "5.000"],
  ],
} as const;

const HORARIO = [
  { dias: "Lunes a viernes", abre: 7, cierra: 19, idx: [1, 2, 3, 4, 5] },
  { dias: "Sábado", abre: 8, cierra: 20, idx: [6] },
  { dias: "Domingo y festivos", abre: 9, cierra: 14, idx: [0] },
];

export function CafeAltamira() {
  const [tab, setTab] = useState<keyof typeof MENU>("Café");
  const [abierto, setAbierto] = useState<boolean | null>(null);
  const [reserva, setReserva] = useState({ nombre: "", personas: "4", fecha: "", hora: "10:00" });
  const [confirmada, setConfirmada] = useState(false);

  useEffect(() => {
    const ahora = new Date();
    const h = HORARIO.find((x) => x.idx.includes(ahora.getDay()));
    const hora = ahora.getHours() + ahora.getMinutes() / 60;
    setAbierto(!!h && hora >= h.abre && hora < h.cierra);
  }, []);

  const reservar = (e: FormEvent) => {
    e.preventDefault();
    if (reserva.nombre.trim() && reserva.fecha) setConfirmada(true);
  };

  return (
    <div style={{ background: C.fondo, color: C.texto }} className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <span style={serif} className="text-2xl italic">Altamira</span>
        <nav className="hidden gap-8 text-sm sm:flex" style={{ color: C.suave }}>
          <a href="#menu">Menú</a><a href="#horario">Horario</a><a href="#reservas">Reservas</a>
        </nav>
        <a href="#reservas" className="rounded-full px-4 py-2 text-sm font-medium text-white" style={{ background: C.acento }}>Reservar</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-8 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.2em]" style={{ color: C.acento }}>Café de especialidad</p>
          <h1 style={serif} className="mt-4 text-5xl leading-[1.05] sm:text-6xl">Café de origen, tostado aquí cada semana.</h1>
          <p className="mt-6 max-w-md text-lg" style={{ color: C.suave }}>Granos de fincas pequeñas, métodos de filtrado y un lugar tranquilo para trabajar o conversar.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className="rounded-full px-6 py-3 text-sm font-medium text-white" style={{ background: C.texto }}>Ver menú</a>
            <a href="#reservas" className="rounded-full border px-6 py-3 text-sm font-medium" style={{ borderColor: C.texto }}>Reservar para grupos</a>
          </div>
        </div>
        <svg viewBox="0 0 400 340" className="w-full" role="img" aria-label="Ilustración de una taza de café">
          <circle cx="210" cy="170" r="160" fill={C.crema} />
          <ellipse cx="200" cy="270" rx="140" ry="22" fill={C.texto} opacity="0.12" />
          <path d="M95 140h210l-18 120a30 30 0 0 1-30 26H143a30 30 0 0 1-30-26z" fill="#fff" />
          <path d="M305 160c40 0 46 64 0 70" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
          <ellipse cx="200" cy="140" rx="105" ry="18" fill={C.texto} />
          <ellipse cx="200" cy="138" rx="92" ry="12" fill="#6F4A2E" />
          <path d="M170 70c-12 20 12 30 0 52M205 58c-14 24 14 36 0 62M240 70c-12 20 12 30 0 52" fill="none" stroke={C.acento} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        </svg>
      </section>

      <section id="menu" className="py-20" style={{ background: "#fff" }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 style={serif} className="text-center text-4xl">Menú</h2>
          <div className="mt-8 flex justify-center gap-2" role="tablist">
            {(Object.keys(MENU) as (keyof typeof MENU)[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className="rounded-full px-5 py-2 text-sm font-medium"
                style={tab === k ? { background: C.texto, color: "#fff" } : { background: C.fondo, color: C.suave }}
              >
                {k}
              </button>
            ))}
          </div>
          <ul className="mt-10 divide-y" style={{ borderColor: C.crema }}>
            {MENU[tab].map(([n, d, p]) => (
              <li key={n} className="flex items-baseline gap-4 py-4" style={{ borderColor: C.crema }}>
                <div className="flex-1">
                  <div className="font-medium">{n}</div>
                  <div className="text-sm" style={{ color: C.suave }}>{d}</div>
                </div>
                <div className="tnum font-medium">${p}</div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-xs" style={{ color: C.suave }}>Precios de ejemplo en pesos colombianos.</p>
        </div>
      </section>

      <section id="horario" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 style={serif} className="text-4xl">Horario</h2>
          {abierto !== null && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium">
              <span className="h-2 w-2 rounded-full" style={{ background: abierto ? "#2F8F4E" : C.acento }} />
              {abierto ? "Abierto ahora" : "Cerrado en este momento"}
            </p>
          )}
          <dl className="mt-8 space-y-3">
            {HORARIO.map((h) => (
              <div key={h.dias} className="flex justify-between border-b pb-3" style={{ borderColor: C.crema }}>
                <dt>{h.dias}</dt>
                <dd className="tnum" style={{ color: C.suave }}>{h.abre}:00 – {h.cierra}:00</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col justify-center rounded-3xl p-8" style={{ background: C.crema }}>
          <h3 style={serif} className="text-2xl">Cómo llegar</h3>
          <p className="mt-3" style={{ color: C.suave }}>Dirección de ejemplo · Barrio de ejemplo</p>
          <p className="mt-1 text-sm" style={{ color: C.suave }}>En un sitio real aquí va el mapa y el botón de indicaciones.</p>
        </div>
      </section>

      <section id="reservas" className="py-20" style={{ background: C.texto, color: C.fondo }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 style={serif} className="text-4xl">Reservas para grupos</h2>
            <p className="mt-4 max-w-sm opacity-80">Para cuatro personas o más. Te confirmamos por WhatsApp el mismo día.</p>
          </div>
          {confirmada ? (
            <div className="rounded-3xl p-8" style={{ background: C.fondo, color: C.texto }} role="status">
              <h3 style={serif} className="text-2xl">¡Listo, {reserva.nombre.split(" ")[0]}!</h3>
              <p className="mt-2" style={{ color: C.suave }}>Mesa para {reserva.personas} personas el {reserva.fecha} a las {reserva.hora}.</p>
              <p className="mt-4 text-xs" style={{ color: C.suave }}>Ejemplo de diseño: este formulario no envía datos.</p>
              <button type="button" className="mt-6 text-sm font-medium underline" onClick={() => setConfirmada(false)}>Hacer otra reserva</button>
            </div>
          ) : (
            <form onSubmit={reservar} className="grid gap-4 rounded-3xl p-8 sm:grid-cols-2" style={{ background: C.fondo, color: C.texto }}>
              <label className="text-sm sm:col-span-2">Nombre
                <input required value={reserva.nombre} onChange={(e) => setReserva({ ...reserva, nombre: e.target.value })} className="mt-1 h-11 w-full rounded-xl border bg-white px-3" style={{ borderColor: C.crema }} />
              </label>
              <label className="text-sm">Personas
                <select value={reserva.personas} onChange={(e) => setReserva({ ...reserva, personas: e.target.value })} className="mt-1 h-11 w-full rounded-xl border bg-white px-3" style={{ borderColor: C.crema }}>
                  {[4, 5, 6, 8, 10, 12].map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
              <label className="text-sm">Hora
                <select value={reserva.hora} onChange={(e) => setReserva({ ...reserva, hora: e.target.value })} className="mt-1 h-11 w-full rounded-xl border bg-white px-3" style={{ borderColor: C.crema }}>
                  {["8:00", "10:00", "12:00", "15:00", "17:00"].map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
              <label className="text-sm sm:col-span-2">Fecha
                <input required type="date" value={reserva.fecha} onChange={(e) => setReserva({ ...reserva, fecha: e.target.value })} className="mt-1 h-11 w-full rounded-xl border bg-white px-3" style={{ borderColor: C.crema }} />
              </label>
              <button type="submit" className="h-12 rounded-full text-sm font-medium text-white sm:col-span-2" style={{ background: C.acento }}>Solicitar reserva</button>
            </form>
          )}
        </div>
      </section>

      <footer className="px-5 py-8 text-center text-xs" style={{ color: C.suave }}>
        Café Altamira es un negocio ficticio creado como ejemplo de diseño por Control360.
      </footer>
    </div>
  );
}
