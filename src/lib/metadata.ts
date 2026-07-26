import type { Metadata } from "next";
import type { Locale, PageKind, Property } from "./content";
import { alternatePath, formatPrice, pagePath } from "./content";

type Entry = Record<Locale, { title: string; description: string }>;

const pageMeta: Record<Exclude<PageKind, "property">, Entry> = {
  home: {
    es: {
      title: "DreamUp Properties · Costa Rica",
      description: "Propiedades en venta en Guanacaste y La Fortuna con precio, ubicación, fotografías y consulta directa.",
    },
    en: {
      title: "DreamUp Properties · Costa Rica",
      description: "Properties for sale in Guanacaste and La Fortuna with price, location, photographs and direct enquiries.",
    },
  },
  listing: {
    es: { title: "Propiedades disponibles en Costa Rica", description: "Compare ubicación, precio, características y fotografías antes de consultar." },
    en: { title: "Available properties in Costa Rica", description: "Compare location, price, features and photographs before making an enquiry." },
  },
  destinations: {
    es: { title: "Destinos", description: "Guanacaste, La Fortuna y San Carlos: clima, conectividad y comunidad antes de decidir." },
    en: { title: "Destinations", description: "Guanacaste, La Fortuna and San Carlos: climate, connectivity and community before deciding." },
  },
  invest: {
    es: { title: "Invertir en Costa Rica", description: "Propiedades y proyectos con información verificable, no promesas de rentabilidad." },
    en: { title: "Invest in Costa Rica", description: "Properties and developments backed by verifiable information, not yield promises." },
  },
  sell: {
    es: { title: "Vender una propiedad", description: "Valoración, fotografía, posicionamiento y el perfil de comprador adecuado." },
    en: { title: "Sell a property", description: "Valuation, photography, positioning and the right buyer profile." },
  },
  about: {
    es: { title: "Nosotros", description: "Acompañamiento inmobiliario con perspectiva local y trato humano en Costa Rica." },
    en: { title: "About", description: "Real estate guidance shaped by local perspective and human service in Costa Rica." },
  },
  contact: {
    es: { title: "Contacto", description: "Consultas sobre vivienda, inversión, venta y recorridos remotos, en español e inglés." },
    en: { title: "Contact", description: "Enquiries about homes, investment, sales and remote tours, in Spanish and English." },
  },
  favorites: {
    es: { title: "Propiedades guardadas", description: "Su selección de propiedades DreamUp." },
    en: { title: "Saved properties", description: "Your DreamUp property selection." },
  },
  privacy: {
    es: { title: "Política de privacidad", description: "Cómo DreamUp Properties trata los datos enviados desde este sitio." },
    en: { title: "Privacy policy", description: "How DreamUp Properties handles data submitted through this site." },
  },
};

/** Tarjeta de enlace: por slug en las fichas, por tipo de página en el resto. */
function ogImage(locale: Locale, kind: PageKind, slug?: string) {
  return [{
    url: `/og/${locale}/${kind === "property" && slug ? slug : kind}`,
    width: 1200,
    height: 630,
  }];
}

function alternates(locale: Locale, kind: PageKind, slug?: string) {
  return {
    canonical: pagePath(locale, kind, slug),
    languages: {
      es: pagePath("es", kind, slug),
      en: pagePath("en", kind, slug),
      "x-default": pagePath("es", kind, slug),
    },
  };
}

export function buildMetadata(locale: Locale, kind: PageKind, property?: Property): Metadata {
  if (kind === "property" && property) {
    const title = `${property.title[locale]} · ${formatPrice(property)}`;
    const description = property.short[locale];
    return {
      title: property.title[locale],
      description,
      alternates: alternates(locale, kind, property.slug),
      robots: property.status === "sold" ? { index: false, follow: true } : undefined,
      openGraph: {
        type: "website",
        title,
        description,
        url: pagePath(locale, kind, property.slug),
        locale: locale === "es" ? "es_CR" : "en_US",
        alternateLocale: locale === "es" ? "en_US" : "es_CR",
        images: ogImage(locale, kind, property.slug),
      },
      twitter: { card: "summary_large_image", title, description, images: ogImage(locale, kind, property.slug) },
    };
  }

  const entry = pageMeta[kind as Exclude<PageKind, "property">][locale];
  return {
    title: kind === "home" ? { absolute: entry.title } : entry.title,
    description: entry.description,
    alternates: alternates(locale, kind),
    // Los favoritos viven en el dispositivo: no hay nada útil que indexar.
    robots: kind === "favorites" ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      title: entry.title,
      description: entry.description,
      url: pagePath(locale, kind),
      locale: locale === "es" ? "es_CR" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_CR",
      images: ogImage(locale, kind),
    },
    twitter: { card: "summary_large_image", title: entry.title, description: entry.description, images: ogImage(locale, kind) },
  };
}

export { alternatePath };
