import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/pages";
import type { Locale } from "@/lib/content";
import { locales } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  return buildMetadata(locale as Locale, "home");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return <HomePage locale={locale as Locale} />;
}
