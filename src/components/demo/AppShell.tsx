"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ClipboardCheck, FileText, FolderKanban, LayoutDashboard, Menu, PiggyBank, RotateCcw, ShoppingCart, X, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { DemoProvider, useDemo } from "@/lib/store";
import { fecha } from "@/lib/format";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { indicadores } from "@/lib/calc";

const nav = [
  { href: "/demo", label: "Dashboard gerencial", icon: LayoutDashboard },
  { href: "/demo/proyectos", label: "Proyectos", icon: FolderKanban },
  { href: "/demo/presupuesto", label: "Control presupuestal", icon: PiggyBank },
  { href: "/demo/compras", label: "Compras", icon: ShoppingCart, badge: "compras" as const },
  { href: "/demo/actividades", label: "Actividades", icon: ClipboardCheck, badge: "actividades" as const },
  { href: "/demo/reportes", label: "Reportes", icon: FileText },
];

function normalizar(p: string) {
  return p.replace(/\/+$/, "") || "/";
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = normalizar(usePathname() ?? "");
  const { data } = useDemo();
  const ind = indicadores(data);
  const badges = { compras: ind.comprasPendientes, actividades: ind.actividadesAtrasadas };
  return (
    <div className="flex h-full flex-col bg-navy-900 text-white">
      <div className="flex h-16 items-center px-5">
        <Link href="/" onClick={onNavigate} aria-label="Ir al sitio comercial"><Logo variant="light" /></Link>
      </div>
      <div className="mx-4 mb-4 rounded-lg bg-white/5 px-3 py-2.5">
        <div className="text-[11px] uppercase tracking-wider text-white/50">Empresa</div>
        <div className="mt-0.5 truncate text-sm font-medium">{data.empresa}</div>
        <div className="text-[11px] text-white/50">Empresa ficticia</div>
      </div>
      <nav className="flex-1 space-y-0.5 px-3" aria-label="Módulos de la demostración">
        {nav.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href;
          const count = badge ? badges[badge] : 0;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active ? "bg-white/10 font-medium text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`h-[18px] w-[18px] ${active ? "text-teal-500" : ""}`} aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {count > 0 && (
                <span className="tnum rounded-full bg-white/10 px-1.5 text-[11px] text-white/80" aria-label={badge === "compras" ? `${count} pendientes de aprobación` : `${count} atrasadas`}>
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver al sitio
        </Link>
      </div>
    </div>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { data, reset, modificado } = useDemo();
  const [confirmar, setConfirmar] = useState(false);
  return (
    <>
      <div className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="flex h-14 items-center gap-3 px-4 sm:px-6">
          <button type="button" onClick={onMenu} className="-ml-1 rounded-lg p-2 text-navy-900 hover:bg-mist lg:hidden" aria-label="Abrir menú de módulos">
            <Menu className="h-5 w-5" />
          </button>
          <div className="lg:hidden"><Logo compact /></div>
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <span className="hidden text-sm text-ink-soft sm:inline">
              Fecha de corte: <span className="font-medium text-navy-900">{fecha(data.fechaCorte)}</span>
            </span>
            <Button variant="secondary" size="sm" onClick={() => setConfirmar(true)} disabled={!modificado} title={modificado ? "Restablecer los datos originales" : "Los datos están en su estado original"}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Restablecer datos</span>
            </Button>
          </div>
        </div>
      </div>
      <Modal
        open={confirmar}
        onClose={() => setConfirmar(false)}
        title="Restablecer datos de demostración"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmar(false)}>Cancelar</Button>
            <Button onClick={() => { reset(); setConfirmar(false); }}>Restablecer</Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink-soft">
          Se descartarán los proyectos creados y los cambios de estado simulados en compras y actividades, y la demostración volverá a sus datos ficticios iniciales.
        </p>
      </Modal>
    </>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-mist">
      <div className="bg-navy-950 px-4 py-1.5 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-500" role="note">
        Entorno de demostración — datos ficticios
      </div>
      <div className="flex">
        <aside className="no-print sticky top-0 hidden h-screen w-64 shrink-0 lg:block">
          <Sidebar />
        </aside>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-navy-950/50" onClick={() => setOpen(false)} aria-hidden="true" />
            <div className="relative h-full w-72 max-w-[85%]">
              <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-4 z-10 rounded-lg p-2 text-white/70 hover:bg-white/10" aria-label="Cerrar menú">
                <X className="h-5 w-5" />
              </button>
              <Sidebar onNavigate={() => setOpen(false)} />
            </div>
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="no-print"><Topbar onMenu={() => setOpen(true)} /></div>
          <main className="print-full mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <DemoProvider>
      <Shell>{children}</Shell>
    </DemoProvider>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900">{title}</h1>
        {description && <p className="mt-1 max-w-3xl text-sm text-ink-soft">{description}</p>}
      </div>
      {actions && <div className="no-print flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

