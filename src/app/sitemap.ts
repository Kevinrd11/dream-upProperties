import type { MetadataRoute } from "next";
import type { PageKind } from "@/lib/content";
import { locales, pagePath, properties } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Los favoritos viven en el dispositivo del visitante: no se indexan.
const indexable: PageKind[] = ["home", "listing", "invest", "sell", "about", "contact", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = locales.flatMap((locale) =>
    indexable.map((kind) => ({
      url: `${siteUrl}${pagePath(locale, kind)}`,
      changeFrequency: "monthly" as const,
      priority: kind === "home" ? 1 : kind === "listing" ? 0.9 : 0.6,
    })),
  );

  const listings = locales.flatMap((locale) =>
    properties
      .filter((property) => property.status === "available")
      .map((property) => ({
        url: `${siteUrl}${pagePath(locale, "property", property.slug)}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
  );

  return [...pages, ...listings];
}
