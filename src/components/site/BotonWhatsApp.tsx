import { MessageCircle } from "lucide-react";
import { PERFIL } from "@/data/perfil";

export const WHATSAPP_URL = `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent("Hola Roberto, vi tu portafolio Control360 y quiero más información.")}`;

/** Botón flotante de WhatsApp para las páginas comerciales. */
export function BotonWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1F9D55] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-[#188247]"
      aria-label="Escribir por WhatsApp"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Escríbeme por WhatsApp</span>
    </a>
  );
}
