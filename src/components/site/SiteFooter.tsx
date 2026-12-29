import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SERVICIOS } from "@/data/servicios";
import { PERFIL } from "@/data/perfil";
import { BotonWhatsApp, WHATSAPP_URL } from "@/components/site/BotonWhatsApp";

export function SiteFooter() {
  return (
    <>
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Plataforma, capacitación, diseño web y automatización con IA para empresas que quieren dejar atrás los archivos dispersos y el trabajo manual repetitivo.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Soluciones</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICIOS.map((s) => (
              <li key={s.id}><Link href={s.href} className="hover:text-white">{s.titulo}</Link></li>
            ))}
            <li><Link href="/casos" className="hover:text-white">Casos reales</Link></li>
            <li><Link href="/sobre-mi" className="hover:text-white">Sobre mí</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Contacto</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={`mailto:${PERFIL.correo}`} className="inline-flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" aria-hidden="true" />{PERFIL.correo}</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp {PERFIL.whatsappVisible}</a></li>
            <li><a href={PERFIL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a> · <a href={PERFIL.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a></li>
          </ul>
          <Link href="/#diagnostico" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal-500 hover:text-white">
            Solicitar diagnóstico <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Control360 Empresarial.</span>
          <span>
            Diseñado y desarrollado por{" "}
            <a href="https://github.com/rojosepe0523-commits" className="text-white/70 underline-offset-2 hover:text-white hover:underline">Roberto José Serrano Pérez</a>
            {" "}· Los ejemplos y la demostración usan datos ficticios. ·{" "}
            <Link href="/politica-de-datos" className="text-white/70 underline-offset-2 hover:text-white hover:underline">Política de datos</Link>
          </span>
        </div>
      </div>
    </footer>
    <BotonWhatsApp />
    </>
  );
}
