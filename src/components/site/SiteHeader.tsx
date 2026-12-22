"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { buttonClass } from "@/components/ui/Button";

const links = [
  { href: "/#soluciones", label: "Plataforma" },
  { href: "/servicios", label: "Servicios" },
  { href: "/#beneficios", label: "Beneficios" },
  { href: "/#demostracion", label: "Demostración" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="Control360 Empresarial — inicio"><Logo /></Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-ink-soft hover:text-navy-900">{l.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/demo" className={buttonClass("ghost", "sm")}>Explorar demostración</Link>
          <a href="/#diagnostico" className={buttonClass("primary", "sm")}>Solicitar diagnóstico</a>
        </div>
        <button
          type="button"
          className="rounded-lg p-2 text-navy-900 hover:bg-mist md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="menu-movil" className="border-t border-line bg-white px-5 pb-5 pt-2 md:hidden" aria-label="Principal móvil">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-[15px] text-navy-900">{l.label}</a>
          ))}
          <div className="mt-4 grid gap-2">
            <Link href="/demo" className={buttonClass("secondary", "md")}>Explorar demostración</Link>
            <a href="/#diagnostico" onClick={() => setOpen(false)} className={buttonClass("primary", "md")}>Solicitar diagnóstico</a>
          </div>
        </nav>
      )}
    </header>
  );
}
