import type { Metadata } from "next";

import "@/styles/globals.css";

// Admin root layout (D-147): English only, never indexed, no analytics or third-party scripts.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
