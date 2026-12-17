import type { Metadata } from "next";

import { ThemeScript } from "@/components/shared/theme-script";
import { siteConfig } from "@/config/site/site";
import { DEFAULT_THEME } from "@/constants/theme/themes";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";

import "@/styles/globals.css";

// "{page} · {brand} Admin", the brand from site config (D-251). Never indexed (D-147).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary("admin");
  const brand = siteConfig.name;
  return {
    title: {
      default: fill(t.titleTemplate, { page: t.overviewTitle, brand }),
      template: fill(t.titleTemplate, { page: "%s", brand }),
    },
    robots: { index: false, follow: false },
  };
}

// Admin root layout (D-147): English only, no analytics or third-party scripts.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    // Same no-flash theme script as the storefront (D-185).
    <html lang="en" data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
