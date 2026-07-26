"use client";

import Link from "next/link";
import type { Locale, Property } from "@/lib/content";
import { listingPath } from "@/lib/content";
import { useFavorites } from "@/lib/use-favorites";
import { PropertyCard } from "./property-card";

export function FavoritesGrid({ locale, items }: { locale: Locale; items: Property[] }) {
  const { ids } = useFavorites();
  const favorites = items.filter((property) => ids.includes(property.id));
  const es = locale === "es";

  if (!favorites.length) {
    return (
      <div className="empty-state">
        <h2>{es ? "Abra una propiedad y use el corazón para guardarla." : "Open a property and use the heart to save it."}</h2>
        <Link className="button" href={listingPath(locale)}>
          {es ? "Explorar propiedades" : "Explore properties"}
        </Link>
      </div>
    );
  }

  return (
    <div className="property-grid">
      {favorites.map((property) => <PropertyCard key={property.id} property={property} locale={locale} />)}
    </div>
  );
}
