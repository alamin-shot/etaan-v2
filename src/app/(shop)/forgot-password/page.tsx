import type { Metadata } from "next";

import { ForgotPasswordView } from "@/components/pages/forgot-password";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/forgot-password",
    title: t.forgotTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordView />;
}
