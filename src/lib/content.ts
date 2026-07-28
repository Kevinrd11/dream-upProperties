export type Locale = "es" | "en";
export const locales: Locale[] = ["es", "en"];
export type PropertyStatus = "available" | "sold";
export type Currency = "USD" | "CRC";
export type Region = "guanacaste" | "la-fortuna" | "san-carlos";

/**
 * Tasa de referencia para comparar precios entre monedas en los filtros.
 * No se muestra como conversión oficial: sólo normaliza el orden y el rango.
 * Debe revisarse periódicamente o sustituirse por una fuente en vivo.
 */
export const CRC_PER_USD = 505;

export type Property = {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  location: Record<Locale, string>;
  region: Region;
  short: Record<Locale, string>;
  description: Record<Locale, string>;
  price: number;
  currency: Currency;
  bedrooms: number;
  bathrooms: number;
  type: "house" | "villa" | "hotel" | "land";
  intent: "home" | "luxury" | "investment";
  status: PropertyStatus;
  featured?: boolean;
  images: string[];
  sourceUrl: string;
  /**
   * Campos pendientes de que DreamUp confirme. La interfaz sólo los muestra
   * cuando existen: nada se publica sin dato verificado. Ver CONTENIDO.md.
   */
  area?: number;
  lotArea?: number;
  yearBuilt?: number;
  parking?: number;
  amenities?: AmenityKey[];
  neighborhood?: Record<Locale, string>;
  distances?: { label: Record<Locale, string>; value: string }[];
  agentId?: string;
};

export type AmenityKey =
  | "pool" | "oceanView" | "garden" | "airConditioning" | "furnished"
  | "gatedCommunity" | "parking" | "terrace" | "beachAccess" | "golf";

export const amenityLabels: Record<AmenityKey, Record<Locale, string>> = {
  pool: { es: "Piscina", en: "Pool" },
  oceanView: { es: "Vista al océano", en: "Ocean view" },
  garden: { es: "Jardín", en: "Garden" },
  airConditioning: { es: "Aire acondicionado", en: "Air conditioning" },
  furnished: { es: "Amueblada", en: "Furnished" },
  gatedCommunity: { es: "Condominio cerrado", en: "Gated community" },
  parking: { es: "Parqueo", en: "Parking" },
  terrace: { es: "Terraza", en: "Terrace" },
  beachAccess: { es: "Acceso a playa", en: "Beach access" },
  golf: { es: "Campo de golf", en: "Golf course" },
};

export const properties: Property[] = [
  {
    id: "DUP-4585",
    slug: "casa-rise-pacific-heights",
    title: {
      es: "Casa Rise · Residencia con vista al océano",
      en: "Casa Rise · Exceptional ocean-view estate",
    },
    location: { es: "Pacific Heights, Costa Rica", en: "Pacific Heights, Costa Rica" },
    region: "guanacaste",
    short: {
      es: "Arquitectura contemporánea, amplitud y una vista que define la experiencia.",
      en: "Contemporary architecture, generous spaces and a view that shapes the experience.",
    },
    description: {
      es: "Casa Rise reúne una galería arquitectónica de gran impacto y seis dormitorios. La información publicada se presenta como referencia y debe confirmarse con un asesor antes de cualquier decisión.",
      en: "Casa Rise combines striking architecture with six bedrooms. Published details are provided for reference and should be confirmed with an advisor before making any decision.",
    },
    price: 2950000,
    currency: "USD",
    bedrooms: 6,
    bathrooms: 6,
    type: "house",
    intent: "luxury",
    status: "available",
    featured: true,
    images: ["/images/casa-rise-1.jpg", "/images/casa-rise-2.jpg", "/images/casa-rise-3.jpg"],
    sourceUrl: "https://dreamupproperties.com/property/casa-rise-exceptional-ocean-view-estate-in-pacific-heights/",
  },
  {
    id: "DUP-NALU",
    slug: "villa-nalu-hacienda-pinilla",
    title: { es: "Villa Nalú · Hacienda Pinilla", en: "Villa Nalú · Hacienda Pinilla" },
    location: { es: "Hacienda Pinilla, Guanacaste", en: "Hacienda Pinilla, Guanacaste" },
    region: "guanacaste",
    short: {
      es: "Una villa de cinco dormitorios en uno de los destinos residenciales más reconocidos de Guanacaste.",
      en: "A five-bedroom villa in one of Guanacaste’s best-known residential destinations.",
    },
    description: {
      es: "Villa Nalú propone una relación fluida entre arquitectura, vegetación y vida al aire libre. Consulte disponibilidad y condiciones actuales con DreamUp.",
      en: "Villa Nalú creates a seamless relationship between architecture, greenery and outdoor living. Confirm current availability and conditions with DreamUp.",
    },
    price: 1599000,
    currency: "USD",
    bedrooms: 5,
    bathrooms: 3,
    type: "villa",
    intent: "luxury",
    status: "available",
    featured: true,
    images: ["/images/villa-nalu-1.jpg", "/images/villa-nalu-2.jpg", "/images/villa-nalu-3.jpg"],
    sourceUrl: "https://dreamupproperties.com/",
  },
  {
    id: "DUP-SELENE",
    slug: "maison-selene-hacienda-pinilla",
    title: { es: "Maison Selène · Lujo en Pinilla", en: "Maison Selène · Luxury in Pinilla" },
    location: { es: "Hacienda Pinilla, Guanacaste", en: "Hacienda Pinilla, Guanacaste" },
    region: "guanacaste",
    short: {
      es: "Una residencia de cuatro dormitorios con lenguaje tropical contemporáneo.",
      en: "A four-bedroom residence with a contemporary tropical character.",
    },
    description: {
      es: "Una propuesta residencial enfocada en diseño, privacidad y cercanía al estilo de vida costero de Guanacaste.",
      en: "A residential proposition shaped by design, privacy and proximity to Guanacaste’s coastal lifestyle.",
    },
    price: 1199000,
    currency: "USD",
    bedrooms: 4,
    bathrooms: 4,
    type: "house",
    intent: "luxury",
    status: "available",
    featured: true,
    images: ["/images/maison-selene-1.jpg", "/images/maison-selene-2.jpg"],
    sourceUrl: "https://dreamupproperties.com/",
  },
  {
    id: "DUP-LUMIN",
    slug: "lumin-house-hacienda-pinilla",
    title: { es: "Lumin House · Refugio tropical", en: "Lumin House · Tropical retreat" },
    location: { es: "Hacienda Pinilla, Guanacaste", en: "Hacienda Pinilla, Guanacaste" },
    region: "guanacaste",
    short: {
      es: "Diseño tropical moderno a pocos pasos del entorno costero.",
      en: "Modern tropical design moments away from the coastal setting.",
    },
    description: {
      es: "Lumin House combina espacios interiores luminosos con áreas abiertas pensadas para el clima y el ritmo de Guanacaste.",
      en: "Lumin House brings light-filled interiors together with open spaces designed around Guanacaste’s climate and pace.",
    },
    price: 1399000,
    currency: "USD",
    bedrooms: 3,
    bathrooms: 3,
    type: "house",
    intent: "luxury",
    status: "available",
    images: ["/images/lumin-house-1.jpg", "/images/lumin-house-2.jpg"],
    sourceUrl: "https://dreamupproperties.com/",
  },
  {
    id: "DUP-AZULIA",
    slug: "casa-azulia",
    title: { es: "Casa Azulia · Elegancia costera", en: "Casa Azulia · Coastal elegance" },
    location: { es: "Guanacaste, Costa Rica", en: "Guanacaste, Costa Rica" },
    region: "guanacaste",
    short: {
      es: "Seis dormitorios y una propuesta de escala generosa para vivir y recibir.",
      en: "Six bedrooms and a generous-scale proposition for living and entertaining.",
    },
    description: {
      es: "Casa Azulia prioriza amplitud, privacidad y áreas sociales conectadas con el exterior.",
      en: "Casa Azulia prioritizes space, privacy and social areas connected to the outdoors.",
    },
    price: 2750000,
    currency: "USD",
    bedrooms: 6,
    bathrooms: 6,
    type: "house",
    intent: "luxury",
    status: "available",
    images: ["/images/casa-azulia-1.jpg", "/images/casa-azulia-2.jpg"],
    sourceUrl: "https://dreamupproperties.com/",
  },
  {
    id: "DUP-ALMA",
    slug: "villa-alma-guanacaste",
    title: { es: "Villa Alma · Guanacaste", en: "Villa Alma · Guanacaste" },
    location: { es: "Hacienda Pinilla, Guanacaste", en: "Hacienda Pinilla, Guanacaste" },
    region: "guanacaste",
    short: {
      es: "Una villa de tres dormitorios con una expresión cálida y atemporal.",
      en: "A three-bedroom villa with a warm, timeless expression.",
    },
    description: {
      es: "Villa Alma ofrece una escala más íntima dentro del portafolio de Guanacaste y una conexión directa con el estilo de vida tropical.",
      en: "Villa Alma offers a more intimate scale within the Guanacaste portfolio and a direct connection to tropical living.",
    },
    price: 840000,
    currency: "USD",
    bedrooms: 3,
    bathrooms: 3,
    type: "villa",
    intent: "home",
    status: "available",
    images: ["/images/villa-alma-1.jpg", "/images/villa-alma-2.jpg"],
    sourceUrl: "https://dreamupproperties.com/",
  },
  {
    id: "DUP-SC-001",
    slug: "residencia-la-fortuna",
    title: { es: "Residencia en condominio · La Fortuna", en: "Gated residence · La Fortuna" },
    location: { es: "La Fortuna, San Carlos", en: "La Fortuna, San Carlos" },
    region: "la-fortuna",
    short: {
      es: "Tres dormitorios en un entorno residencial cercano a uno de los destinos más emblemáticos del país.",
      en: "Three bedrooms in a residential setting near one of Costa Rica’s most iconic destinations.",
    },
    description: {
      es: "Una opción residencial en La Fortuna con tres dormitorios y cuatro baños. Disponibilidad y características sujetas a confirmación.",
      en: "A residential option in La Fortuna with three bedrooms and four bathrooms. Availability and features are subject to confirmation.",
    },
    price: 350000,
    currency: "USD",
    bedrooms: 3,
    bathrooms: 4,
    type: "house",
    intent: "investment",
    status: "available",
    images: ["/images/la-fortuna-1.webp", "/images/la-fortuna-2.webp"],
    sourceUrl: "https://dreamupproperties.com/",
  },
  {
    id: "DUP-SOLD-001",
    slug: "residencia-la-abundancia",
    title: { es: "Residencia · La Abundancia", en: "Residence · La Abundancia" },
    location: { es: "Ciudad Quesada, San Carlos", en: "Ciudad Quesada, San Carlos" },
    region: "san-carlos",
    short: {
      es: "Propiedad vendida, conservada como referencia del trabajo de DreamUp.",
      en: "Sold property retained as a reference of DreamUp’s work.",
    },
    description: {
      es: "Esta propiedad ya fue vendida y no aparece dentro del inventario disponible.",
      en: "This property has been sold and is not included in the available inventory.",
    },
    price: 130000000,
    currency: "CRC",
    bedrooms: 3,
    bathrooms: 2,
    type: "house",
    intent: "home",
    status: "sold",
    images: ["/images/sold-residence-1.webp"],
    sourceUrl: "https://dreamupproperties.com/",
  },
];

export const destinations = [
  {
    id: "guanacaste",
    image: "/images/destination-guanacaste.jpg",
    title: { es: "Guanacaste", en: "Guanacaste" },
    copy: {
      es: "Costa, arquitectura y comunidades residenciales con alcance internacional.",
      en: "Coastline, architecture and residential communities with international reach.",
    },
  },
  {
    id: "la-fortuna",
    image: "/images/destination-fortuna.jpg",
    title: { es: "La Fortuna", en: "La Fortuna" },
    copy: {
      es: "Naturaleza, turismo y oportunidades residenciales en torno al volcán Arenal.",
      en: "Nature, tourism and residential opportunities around Arenal Volcano.",
    },
  },
  {
    id: "san-carlos",
    image: "/images/destination-san-carlos.jpg",
    title: { es: "San Carlos", en: "San Carlos" },
    copy: {
      es: "Vivienda, tierra e inversión en una de las regiones más dinámicas del norte.",
      en: "Homes, land and investment across one of northern Costa Rica’s most dynamic regions.",
    },
  },
];

/**
 * Fundadores de DreamUp Properties. El orden es el de la fotografía
 * (`/images/fundadores.webp`, de izquierda a derecha): la rejilla de tres
 * columnas de `.founders__names` coloca cada nombre bajo su retrato. Si se
 * reemplaza la foto, hay que revisar este orden.
 *
 * Los nombres y cargos son los que aparecen en el material del cliente. No hay
 * teléfono directo, idiomas ni biografía confirmados: por eso no se publican.
 */
export const founders = [
  {
    name: "José Arias",
    role: { es: "Director de operaciones · COO", en: "Chief Operating Officer · COO" },
  },
  {
    name: "Romano",
    role: { es: "Director ejecutivo · CEO", en: "Chief Executive Officer · CEO" },
  },
  {
    name: "Leonard Cambronero",
    role: { es: "Director financiero · CFO", en: "Chief Financial Officer · CFO" },
  },
];

export const typeLabels: Record<Property["type"], Record<Locale, string>> = {
  house: { es: "Casa", en: "House" },
  villa: { es: "Villa", en: "Villa" },
  hotel: { es: "Hotel", en: "Hotel" },
  land: { es: "Terreno", en: "Land" },
};

export const regionLabels: Record<Region, Record<Locale, string>> = {
  guanacaste: { es: "Guanacaste", en: "Guanacaste" },
  "la-fortuna": { es: "La Fortuna", en: "La Fortuna" },
  "san-carlos": { es: "San Carlos", en: "San Carlos" },
};

export const intentLabels: Record<Property["intent"], Record<Locale, string>> = {
  home: { es: "Vivienda", en: "Home" },
  luxury: { es: "Lujo", en: "Luxury" },
  investment: { es: "Inversión", en: "Investment" },
};

/*
 * Las opciones de los filtros salen del inventario, no del catálogo de tipos.
 * Antes `hotel` y `land` figuraban en los selectores sin que ninguna propiedad
 * los usara: devolvían siempre cero resultados, y un filtro que nunca funciona
 * pone en duda todos los demás. Si mañana entra un hotel, la opción aparece sola.
 */
function inInventory<K extends string>(pick: (property: Property) => K, order: readonly K[]) {
  const present = new Set(properties.map(pick));
  return order.filter((key) => present.has(key));
}

export const availableTypes = inInventory(
  (property) => property.type,
  Object.keys(typeLabels) as Property["type"][],
);

export const availableRegions = inInventory(
  (property) => property.region,
  Object.keys(regionLabels) as Region[],
);

export const copy = {
  es: {
    nav: {
      properties: "Propiedades",
      destinations: "Destinos",
      invest: "Invertir",
      sell: "Vender",
      about: "Nosotros",
      contact: "Contacto",
    },
    explore: "Explorar propiedades",
    advisor: "Hablar con un asesor",
    whatsapp: "WhatsApp",
    view: "Ver propiedad",
    available: "Disponible",
    sold: "Vendida",
    investment: "Inversión",
    beds: "hab.",
    baths: "baños",
    bedrooms: "Dormitorios",
    bathrooms: "Baños",
    area: "Construcción",
    lotArea: "Lote",
    yearBuilt: "Año",
    parking: "Parqueos",
    type: "Tipo",
    reference: "Referencia",
    share: "Compartir",
    linkCopied: "Enlace copiado",
    amenities: "Amenidades",
    neighborhood: "La zona",
    keyFacts: "Datos clave",
    visit: "Coordinar visita",
    pendingData: "DreamUp confirma los detalles técnicos de esta propiedad a solicitud.",
  },
  en: {
    nav: {
      properties: "Properties",
      destinations: "Destinations",
      invest: "Invest",
      sell: "Sell",
      about: "About",
      contact: "Contact",
    },
    explore: "Explore properties",
    advisor: "Talk to an advisor",
    whatsapp: "WhatsApp",
    view: "View property",
    available: "Available",
    sold: "Sold",
    investment: "Investment",
    beds: "beds",
    baths: "baths",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    area: "Built area",
    lotArea: "Lot",
    yearBuilt: "Year",
    parking: "Parking",
    type: "Type",
    reference: "Reference",
    share: "Share",
    linkCopied: "Link copied",
    amenities: "Amenities",
    neighborhood: "The area",
    keyFacts: "Key facts",
    visit: "Arrange a visit",
    pendingData: "DreamUp confirms the technical details of this property on request.",
  },
} as const;

export function formatPrice(property: Property) {
  return formatMoney(property.price, property.currency);
}

export function formatMoney(amount: number, currency: Currency) {
  // El dólar se escribe siempre a la anglosajona ($1,599,000): en es-CR el
  // formateador produce "USD 1 599 000", que no es como se anuncia una
  // propiedad en Costa Rica. Los colones sí usan el formato local.
  const tag = currency === "USD" ? "en-US" : "es-CR";
  return new Intl.NumberFormat(tag, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Precio normalizado a USD, sólo para ordenar y filtrar por rango. */
export function priceInUsd(property: Property) {
  return property.currency === "USD" ? property.price : property.price / CRC_PER_USD;
}

/* --------------------------------- rutas --------------------------------- */

export type PageKind =
  | "home" | "listing" | "property" | "destinations" | "invest"
  | "sell" | "about" | "contact" | "favorites" | "privacy";

/** Único lugar donde vive la traducción de rutas. */
export const routeSlugs: Record<Locale, Record<Exclude<PageKind, "home">, string>> = {
  es: {
    listing: "propiedades",
    property: "propiedad",
    destinations: "destinos",
    invest: "invertir",
    sell: "vender",
    about: "nosotros",
    contact: "contacto",
    favorites: "favoritos",
    privacy: "privacidad",
  },
  en: {
    listing: "properties",
    property: "property",
    destinations: "destinations",
    invest: "invest",
    sell: "sell",
    about: "about",
    contact: "contact",
    favorites: "favorites",
    privacy: "privacy",
  },
};

export function pagePath(locale: Locale, kind: PageKind, slug?: string) {
  if (kind === "home") return `/${locale}`;
  const base = `/${locale}/${routeSlugs[locale][kind]}`;
  return slug ? `${base}/${slug}` : base;
}

export function listingPath(locale: Locale) {
  return pagePath(locale, "listing");
}

export function propertyPath(locale: Locale, slug: string) {
  return pagePath(locale, "property", slug);
}

/** Resuelve los segmentos de URL a una página. Devuelve null si no existe. */
export function resolveRoute(locale: Locale, segments: string[]): { kind: PageKind; slug?: string } | null {
  if (segments.length === 0) return { kind: "home" };
  const table = routeSlugs[locale];
  const entry = (Object.keys(table) as Exclude<PageKind, "home">[]).find((kind) => table[kind] === segments[0]);
  if (!entry) return null;
  if (entry === "property") {
    return segments.length === 2 ? { kind: "property", slug: segments[1] } : null;
  }
  return segments.length === 1 ? { kind: entry } : null;
}

/** La misma página en el otro idioma, conservando el slug de propiedad. */
export function alternatePath(locale: Locale, kind: PageKind, slug?: string) {
  const other: Locale = locale === "es" ? "en" : "es";
  return pagePath(other, kind, slug);
}
