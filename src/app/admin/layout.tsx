import type { Metadata } from "next";
import { ThemeScript } from "@/components/shared/theme-script";
import { DEFAULT_THEME } from "@/constants/theme/themes";

import "@/styles/globals.css";

// Admin root layout (D-147): English only, never indexed, no analytics or third-party scripts.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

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
