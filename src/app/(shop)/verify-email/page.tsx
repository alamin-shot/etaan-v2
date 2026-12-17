import type { Metadata } from "next";

import { VerifyEmailView } from "@/components/pages/verify-email";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/verify-email",
    title: t.verifyTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function VerifyEmailPage() {
  return <VerifyEmailView />;
}
