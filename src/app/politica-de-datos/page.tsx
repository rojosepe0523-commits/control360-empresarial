import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PERFIL } from "@/data/perfil";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description: "Cómo se recolectan, usan y protegen los datos personales enviados a través de este sitio.",
};

const VIGENCIA = "29 de diciembre de 2026";

const secciones: { t: string; c: React.ReactNode }[] = [
  {
    t: "1. Responsable del tratamiento",
    c: (
      <p>
        Roberto José Serrano Pérez, persona natural, con domicilio en el Valle del Cauca, Colombia, es el responsable del tratamiento de los datos
        personales recolectados en este sitio. Canales de atención: correo electrónico <a href={`mailto:${PERFIL.correo}`} className="font-medium text-navy-700 underline underline-offset-2">{PERFIL.correo}</a>, WhatsApp {PERFIL.whatsappVisible}, o el <Link href="/?necesidad=Consulta%20sobre%20mis%20datos%20personales#diagnostico" className="font-medium text-navy-700 underline underline-offset-2">formulario de contacto</Link>, seleccionando «Consulta sobre mis datos personales».
      </p>
    ),
  },
  {
    t: "2. Marco legal",
    c: <p>Esta política se adopta en cumplimiento de la Ley Estatutaria 1581 de 2012 y del capítulo 25 del Decreto 1074 de 2015 (que compiló el Decreto 1377 de 2013), y de las normas que los modifiquen o sustituyan.</p>,
  },
  {
    t: "3. Datos que se recolectan",
    c: (
      <>
        <p>Solo los que la persona escribe en el formulario de diagnóstico o contacto:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Nombre, empresa, correo electrónico y teléfono (opcional).</li>
          <li>Sector, necesidad principal y el comentario que decida escribir.</li>
        </ul>
        <p className="mt-2">No se solicitan datos sensibles ni datos de niñas, niños o adolescentes. Los ejemplos, la demostración y el autodiagnóstico funcionan en el navegador del visitante y no envían sus respuestas.</p>
      </>
    ),
  },
  {
    t: "4. Finalidades",
    c: (
      <ul className="list-disc space-y-1 pl-5">
        <li>Responder la solicitud de diagnóstico, propuesta o información enviada.</li>
        <li>Contactar a la persona por correo o teléfono para coordinar reuniones relacionadas con su solicitud.</li>
        <li>Llevar un registro de las solicitudes recibidas y su seguimiento.</li>
      </ul>
    ),
  },
  {
    t: "5. Autorización",
    c: <p>Al marcar la casilla de autorización y enviar el formulario, la persona autoriza de forma previa, expresa e informada el tratamiento de sus datos para las finalidades descritas. Sin esa autorización el formulario no se envía.</p>,
  },
  {
    t: "6. Encargados y proveedores",
    c: (
      <p>
        Para entregar las solicitudes por correo se usa el servicio Web3Forms, y el sitio está alojado en Cloudflare Pages. Estos proveedores pueden procesar los
        datos en servidores ubicados fuera de Colombia, únicamente para prestar el servicio. Los datos no se venden ni se comparten con terceros para otros fines.
      </p>
    ),
  },
  {
    t: "7. Derechos del titular",
    c: (
      <>
        <p>Como titular de los datos tienes derecho a:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Conocer, actualizar y rectificar tus datos.</li>
          <li>Solicitar prueba de la autorización otorgada.</li>
          <li>Ser informado sobre el uso que se ha dado a tus datos.</li>
          <li>Revocar la autorización y solicitar la supresión de tus datos cuando no exista un deber legal de conservarlos.</li>
          <li>Acceder gratuitamente a tus datos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio, una vez agotado el trámite de consulta o reclamo ante el responsable.</li>
        </ul>
      </>
    ),
  },
  {
    t: "8. Consultas y reclamos",
    c: (
      <p>
        Las consultas se responden en un máximo de diez (10) días hábiles y los reclamos en un máximo de quince (15) días hábiles contados desde su recibo, con
        las prórrogas previstas en los artículos 14 y 15 de la Ley 1581 de 2012 cuando no sea posible atenderlos en ese plazo, informando el motivo.
      </p>
    ),
  },
  {
    t: "9. Seguridad y conservación",
    c: <p>Los datos se conservan solo mientras sean necesarios para atender la solicitud y su seguimiento, y luego se eliminan. Se aplican medidas razonables para evitar su pérdida, uso o acceso no autorizado.</p>,
  },
  {
    t: "10. Vigencia y cambios",
    c: <p>Esta política rige desde el {VIGENCIA}. Cualquier cambio sustancial se publicará en esta misma página antes de aplicarse.</p>,
  },
];

export default function PoliticaPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">Documento legal</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-navy-900">Política de tratamiento de datos personales</h1>
        <p className="mt-3 text-sm text-ink-soft">Vigente desde el {VIGENCIA}.</p>
        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-navy-900">
          {secciones.map((s) => (
            <section key={s.t}>
              <h2 className="text-lg font-semibold">{s.t}</h2>
              <div className="mt-2 text-ink">{s.c}</div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
