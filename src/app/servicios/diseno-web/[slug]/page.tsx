import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EJEMPLOS_WEB } from "@/data/servicios";
import { BarraEjemplo } from "@/components/servicios/ejemplos/BarraEjemplo";
import { CafeAltamira } from "@/components/servicios/ejemplos/CafeAltamira";
import { CeibaContadores } from "@/components/servicios/ejemplos/CeibaContadores";
import { FerreteriaElRoble } from "@/components/servicios/ejemplos/FerreteriaElRoble";

const COMPONENTES = { "cafe-altamira": CafeAltamira, "ceiba-contadores": CeibaContadores, "ferreteria-el-roble": FerreteriaElRoble } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return EJEMPLOS_WEB.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = EJEMPLOS_WEB.find((x) => x.slug === slug);
  return { title: e ? `${e.negocio} (ejemplo de diseño)` : "Ejemplo", robots: { index: false } };
}

export default async function EjemploPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = EJEMPLOS_WEB.find((x) => x.slug === slug);
  const Componente = COMPONENTES[slug as keyof typeof COMPONENTES];
  if (!e || !Componente) notFound();
  return (
    <>
      <BarraEjemplo negocio={e.negocio} tipo={e.tipo} />
      <Componente />
    </>
  );
}
