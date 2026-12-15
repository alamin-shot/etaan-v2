import { notFound } from "next/navigation";

import type { Metadata } from "next";
import { publicEnv } from "@/config/env-public";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { SessionLayer } from "@/components/features/session";
import { AuthStoreProvider } from "@/store/provider/AuthStoreProvider";
import { ThemeScript } from "@/components/shared/theme-script";
import { siteConfig } from "@/config/site/site";
import { DEFAULT_THEME } from "@/constants/theme/themes";
import { LOCALES } from "@/constants/locales";
import { isLocale } from "@/lib/i18n/is-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fontVariables } from "@/config/fonts/font-variables";

import "@/styles/globals.css";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = isLocale(locale) ? await getDictionary(locale, "seo") : null;
  return {
    metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
    title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
    description: t?.siteDescription,
  };
}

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
    // suppressHydrationWarning: ThemeScript may change data-theme before hydration (D-182).
    <html
      lang={locale}
      data-theme={DEFAULT_THEME}
      className={fontVariables()}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col">
        <AuthStoreProvider>
          <SkipLink />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <SiteFooter />
          <SessionLayer />
        </AuthStoreProvider>
      </body>
    </html>
  );
}
