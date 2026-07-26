import type { Locale, PageKind } from "@/lib/content";
import { formatPrice, locales, properties } from "@/lib/content";
import { renderOgImage } from "@/lib/og";

/**
 * Tarjeta de enlace por página e inmueble. Va en una ruta propia porque
 * Next no admite `opengraph-image` dentro de un segmento catch-all.
 */

const pageCards: Record<Exclude<PageKind, "property">, Record<Locale, { eyebrow: string; title: string }> & { image: string }> = {
  home: {
    image: "/images/casa-rise-1.jpg",
    es: { eyebrow: "Residencias e inversión", title: "Propiedades que conectan con la Costa Rica que quiere vivir." },
    en: { eyebrow: "Homes & investment", title: "Properties connected to the Costa Rica you want to experience." },
  },
  listing: {
    image: "/images/villa-nalu-1.jpg",
    es: { eyebrow: "Inventario", title: "Propiedades disponibles en Costa Rica" },
    en: { eyebrow: "Portfolio", title: "Available properties in Costa Rica" },
  },
  destinations: {
    image: "/images/destination-guanacaste.jpg",
    es: { eyebrow: "Destinos", title: "Guanacaste, La Fortuna y San Carlos" },
    en: { eyebrow: "Destinations", title: "Guanacaste, La Fortuna and San Carlos" },
  },
  invest: {
    image: "/images/casa-azulia-1.jpg",
    es: { eyebrow: "Invertir", title: "Una inversión empieza por información clara." },
    en: { eyebrow: "Invest", title: "An investment starts with clear information." },
  },
  sell: {
    image: "/images/sell-property.jpg",
    es: { eyebrow: "Para propietarios", title: "Presente su propiedad con criterio y claridad." },
    en: { eyebrow: "For owners", title: "Present your property with care and clarity." },
  },
  about: {
    image: "/images/lumin-house-1.jpg",
    es: { eyebrow: "Sobre DreamUp", title: "Acompañamiento con perspectiva local y trato humano." },
    en: { eyebrow: "About DreamUp", title: "Guidance shaped by local perspective and human service." },
  },
  contact: {
    image: "/images/villa-alma-1.jpg",
    es: { eyebrow: "Contacto", title: "Cuéntenos qué está buscando." },
    en: { eyebrow: "Contact", title: "Tell us what you’re looking for." },
  },
  favorites: {
    image: "/images/maison-selene-1.jpg",
    es: { eyebrow: "Su selección", title: "Propiedades guardadas" },
    en: { eyebrow: "Your selection", title: "Saved properties" },
  },
  privacy: {
    image: "/images/lifestyle-costa-rica.jpg",
    es: { eyebrow: "Legal", title: "Política de privacidad" },
    en: { eyebrow: "Legal", title: "Privacy policy" },
  },
};

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    ...Object.keys(pageCards).map((key) => ({ locale, key })),
    ...properties.map((property) => ({ locale, key: property.slug })),
  ]);
}

export const dynamicParams = false;

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string; key: string }> }) {
  const { locale, key } = await params;
  const lang = (locales.includes(locale as Locale) ? locale : "es") as Locale;

  const property = properties.find((item) => item.slug === key);
  if (property) {
    // La fuente del lienzo no trae glifo para ₡, así que en las tarjetas
    // los colones se escriben con el código de moneda.
    const price = property.currency === "CRC"
      ? `CRC ${new Intl.NumberFormat("es-CR", { maximumFractionDigits: 0 }).format(property.price)}`
      : formatPrice(property);
    return renderOgImage({
      eyebrow: property.location[lang],
      title: property.title[lang],
      meta: price,
      image: property.images[0],
    });
  }

  const card = pageCards[key as Exclude<PageKind, "property">] ?? pageCards.home;
  return renderOgImage({ ...card[lang], image: card.image });
}
