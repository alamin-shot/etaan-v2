import type { Metadata } from "next";

import { ThemeScript } from "@/components/shared/theme-script";
import { fontVariables } from "@/config/fonts/font-variables";
import { siteConfig } from "@/config/site/site";
import { DEFAULT_ADMIN_THEME } from "@/constants/admin/theme";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { brandIcons } from "@/lib/seo/brand-icons";
import { fill } from "@/lib/text/fill";
import { getBrand } from "@/services/content/get-brand";

import "@/styles/globals.css";
import "@/styles/admin.css";

// "{page} · {brand} Admin", the brand from site config (D-251). Never indexed (D-147).
export async function generateMetadata(): Promise<Metadata> {
  const [t, saved] = await Promise.all([getDictionary("admin"), getBrand()]);
  const brand = siteConfig.name;
  return {
    title: {
      default: fill(t.titleTemplate, { page: t.overviewTitle, brand }),
      template: fill(t.titleTemplate, { page: "%s", brand }),
    },
    icons: brandIcons(saved),
    robots: { index: false, follow: false },
  };
}

// Admin root layout (D-147): English only, no analytics or third-party scripts.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    // data-app switches on the admin design (D-272); its own no-flash theme script (D-185, D-273).
    <html
      lang="en"
      data-app="admin"
      data-theme={DEFAULT_ADMIN_THEME}
      className={fontVariables()}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript app="admin" />
      </head>
      <body className="bg-canvas">{children}</body>
    </html>
  );
}
