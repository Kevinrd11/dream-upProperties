import type { Metadata } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/content";
import { locales } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// Variable: un solo archivo cubre todo el rango de grosor de los titulares.
// Newsreader en lugar de Fraunces y Archivo en lugar de Inter: el par anterior
// es la firma tipográfica más repetida del "editorial cálido" generado, y
// Newsreader además trae tamaño óptico real para los titulares grandes.
const serif = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const sans = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "DreamUp Properties · Costa Rica", template: "%s · DreamUp Properties" },
  openGraph: { type: "website", siteName: "DreamUp Properties" },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
