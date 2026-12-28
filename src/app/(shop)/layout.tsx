import type { Metadata } from "next";
import { publicEnv } from "@/config/env-public";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { AnalyticsLayer } from "@/components/features/analytics";
import { SessionLayer } from "@/components/features/session";
import { AuthStoreProvider } from "@/store/provider/AuthStoreProvider";
import { CartStoreProvider } from "@/store/provider/CartStoreProvider";
import { CartArea } from "@/components/features/cart/CartArea";
import { ThemeScript } from "@/components/shared/theme-script";
import { DEFAULT_THEME } from "@/constants/theme/themes";
import { brandIcons } from "@/lib/seo/brand-icons";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getBrand } from "@/services/content/get-brand";
import { fontVariables } from "@/config/fonts/font-variables";

import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const [t, brand] = await Promise.all([getDictionary("seo"), getBrand()]);
  return {
    metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
    title: { default: brand.name, template: `%s | ${brand.name}` },
    icons: brandIcons(brand),
    description: t.siteDescription,
  };
}

export default function ShopLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: ThemeScript may change data-theme before hydration (D-182).
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      className={fontVariables()}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col">
        <AuthStoreProvider>
          <CartStoreProvider>
            <SkipLink />
            <SiteHeader />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <SiteFooter />
            <SessionLayer />
            <CartArea />
            <AnalyticsLayer />
          </CartStoreProvider>
        </AuthStoreProvider>
      </body>
    </html>
  );
}
