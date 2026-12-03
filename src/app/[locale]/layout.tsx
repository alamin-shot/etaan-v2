import { notFound } from "next/navigation";

import type { Metadata } from "next";
import { publicEnv } from "@/config/env-public";
import { siteConfig } from "@/config/site/site";
import { LOCALES } from "@/constants/locales";
import { isLocale } from "@/lib/i18n/is-locale";

import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
