import type { Metadata } from "next";

import { RegisterView } from "@/components/pages/register";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Account pages are never indexed (§3.7 exempt list).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/register",
    title: t.registerTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function RegisterPage() {
  return <RegisterView />;
}
