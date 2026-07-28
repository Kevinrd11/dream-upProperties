import Link from "next/link";
import type { Locale, Property } from "@/lib/content";
import { copy, formatPrice, propertyPath, typeLabels } from "@/lib/content";
import { FavoriteButton } from "./favorite-button";
import { ArrowIcon, PinIcon } from "./icons";
import { Photo } from "./photo";

export function PropertyCard({
  property,
  locale,
  priority = false,
}: {
  property: Property;
  locale: Locale;
  priority?: boolean;
}) {
  const t = copy[locale];
  const href = propertyPath(locale, property.slug);
  const sold = property.status === "sold";

  return (
    <article className={`property-card ${sold ? "is-sold" : ""}`}>
      <div className="property-card__media">
        <Photo
          src={property.images[0]}
          alt={property.title[locale]}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
          priority={priority}
        />
        <div className="property-card__tags">
          <span>{sold ? t.sold : t.available}</span>
          {property.intent === "investment" && <span className="tag-accent">{t.investment}</span>}
        </div>
        <FavoriteButton id={property.id} locale={locale} />
      </div>
      <div className="property-card__body">
        <div className="property-card__location"><PinIcon />{property.location[locale]}</div>
        {/*
          Un único enlace que cubre la tarjeta entera (ver .property-card__link):
          antes sólo navegaba la foto, y el badge encima de ella interceptaba el
          clic sin llevar a ninguna parte.
        */}
        {/*
          La flecha sustituye al antiguo enlace "Ver" bajo el resumen, que
          duplicaba el destino del título y competía con él. Es decorativa: el
          nombre accesible del enlace sigue siendo el título.
        */}
        <h3>
          <Link className="property-card__link" href={href}>{property.title[locale]}</Link>
          <ArrowIcon />
        </h3>
        <p className="property-price">{formatPrice(property)}</p>
        <div className="property-meta">
          <span>{property.bedrooms} {t.beds}</span>
          <span>{property.bathrooms} {t.baths}</span>
          {property.area ? <span>{property.area} m²</span> : <span>{typeLabels[property.type][locale]}</span>}
        </div>
        <p className="property-card__summary">{property.short[locale]}</p>
      </div>
    </article>
  );
}
