/**
 * Canal de contacto del formulario "Solicitar diagnóstico".
 *
 * Las solicitudes se envían a Web3Forms (https://web3forms.com), que las reenvía por correo
 * a la dirección asociada a la clave de acceso. La clave es pública por diseño (solo permite
 * enviar mensajes a ese correo), por eso puede ir en el código del navegador.
 *
 * Se configura con la variable de entorno NEXT_PUBLIC_WEB3FORMS_KEY al compilar
 * (en Cloudflare Pages: Settings → Variables and Secrets).
 */
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export function formularioConfigurado(): boolean {
  return /^[0-9a-f-]{20,}$/i.test(WEB3FORMS_KEY);
}
