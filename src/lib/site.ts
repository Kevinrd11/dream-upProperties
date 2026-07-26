/**
 * URL pública del sitio. En Vercel se resuelve sola en preview y producción,
 * de modo que un despliegue de revisión nunca apunta al dominio del cliente.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

/** Datos de contacto: un solo lugar en vez de repetir el número en 9 archivos. */
export const contact = {
  phone: "+506 8503-5445",
  phoneHref: "tel:+50685035445",
  whatsapp: "50685035445",
  email: "gerencia@duphomes.com",
};

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
