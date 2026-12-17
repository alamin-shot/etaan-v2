import type { Metadata } from "next";

import { ResetPasswordView } from "@/components/pages/reset-password";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/reset-password",
    title: t.resetTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function ResetPasswordPage() {
  return <ResetPasswordView />;
}
