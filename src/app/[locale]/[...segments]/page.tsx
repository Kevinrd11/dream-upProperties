import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { FavoritesPage, InfoPage, ListingPage, PrivacyPage, PropertyPage } from "@/components/pages";
import type { Locale } from "@/lib/content";
import { listingPath, locales, properties, resolveRoute, routeSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; segments: string[] }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    ...(Object.keys(routeSlugs[locale]) as (keyof (typeof routeSlugs)[Locale])[])
      .filter((kind) => kind !== "property")
      .map((kind) => ({ locale, segments: [routeSlugs[locale][kind]] })),
    ...properties.map((property) => ({
      locale,
      segments: [routeSlugs[locale].property, property.slug],
    })),
  ]);
}

/** Resuelve la URL a una página concreta, o 404 si no existe. */
async function resolve(params: Props["params"]) {
  const { locale, segments } = await params;
  if (!locales.includes(locale as Locale)) return null;
  const route = resolveRoute(locale as Locale, segments);
  if (!route) return null;
  const property = route.slug ? properties.find((item) => item.slug === route.slug) : undefined;
  if (route.kind === "property" && !property) return null;
  return { locale: locale as Locale, ...route, property };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = await resolve(params);
  if (!route) return {};
  return buildMetadata(route.locale, route.kind, route.property);
}

export default async function Page({ params }: Props) {
  const route = await resolve(params);
  if (!route) notFound();
  const { locale, kind, property } = route;

  switch (kind) {
    case "listing":
      return <ListingPage locale={locale} />;
    case "property":
      return <PropertyPage locale={locale} property={property!} />;
    case "favorites":
      return <FavoritesPage locale={locale} />;
    case "privacy":
      return <PrivacyPage locale={locale} />;
    case "destinations":
      redirect(listingPath(locale));
    // La home la sirve [locale]/page.tsx: aquí los segmentos nunca están vacíos.
    case "home":
      notFound();
    default:
      return <InfoPage locale={locale} kind={kind} />;
  }
}

export const dynamicParams = false;
