import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://control360-empresarial.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Control360 Empresarial", template: "%s · Control360 Empresarial" },
  description: "Controla tus proyectos, presupuestos y operaciones desde un solo lugar.",
  authors: [{ name: "Roberto José Serrano Pérez", url: "https://github.com/rojosepe0523-commits" }],
  openGraph: {
    title: "Control360 Empresarial",
    description: "Controla tus proyectos, presupuestos y operaciones desde un solo lugar. Demostración interactiva con datos ficticios.",
    type: "website",
    locale: "es_CO",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Control360 Empresarial" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#142B3A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body className="min-h-screen bg-white text-ink">{children}</body>
    </html>
  );
}
