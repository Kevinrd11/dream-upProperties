import type { Locale, Property } from "@/lib/content";
import { listingPath, propertyPath, regionLabels, typeLabels } from "@/lib/content";
import { contact, siteUrl } from "@/lib/site";

function Ld({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // El contenido es nuestro y se serializa desde objetos, no desde entrada
      // de usuario; se escapa `<` para no cerrar el script por accidente.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function OrganizationSchema() {
  return (
    <Ld
      data={{
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        name: "DreamUp Properties",
        url: siteUrl,
        email: contact.email,
        telephone: contact.phone,
        areaServed: { "@type": "Country", name: "Costa Rica" },
        availableLanguage: ["es", "en"],
      }}
    />
  );
}

export function PropertySchema({ property, locale }: { property: Property; locale: Locale }) {
  const url = `${siteUrl}${propertyPath(locale, property.slug)}`;
  return (
    <>
      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          "@id": url,
          url,
          name: property.title[locale],
          description: property.short[locale],
          inLanguage: locale,
          image: property.images.map((image) => `${siteUrl}${image}`),
          datePosted: undefined,
          offers: {
            "@type": "Offer",
            price: property.price,
            priceCurrency: property.currency,
            availability:
              property.status === "sold"
                ? "https://schema.org/SoldOut"
                : "https://schema.org/InStock",
          },
          about: {
            "@type": "Residence",
            name: property.title[locale],
            numberOfBedrooms: property.bedrooms,
            numberOfBathroomsTotal: property.bathrooms,
            // Sólo se declara lo que DreamUp ha confirmado.
            ...(property.area ? { floorSize: { "@type": "QuantitativeValue", value: property.area, unitCode: "MTK" } } : {}),
            ...(property.yearBuilt ? { yearBuilt: property.yearBuilt } : {}),
            additionalType: typeLabels[property.type].en,
            address: {
              "@type": "PostalAddress",
              addressRegion: regionLabels[property.region][locale],
              addressCountry: "CR",
            },
          },
          broker: { "@type": "RealEstateAgent", name: "DreamUp Properties", url: siteUrl },
        }}
      />
      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "DreamUp", item: `${siteUrl}/${locale}` },
            { "@type": "ListItem", position: 2, name: locale === "es" ? "Propiedades" : "Properties", item: `${siteUrl}${listingPath(locale)}` },
            { "@type": "ListItem", position: 3, name: property.title[locale], item: url },
          ],
        }}
      />
    </>
  );
}
