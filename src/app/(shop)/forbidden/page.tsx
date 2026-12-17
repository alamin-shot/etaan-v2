import type { Metadata } from "next";
import { ForbiddenView } from "@/components/pages/forbidden";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Static 403 page (D-087); proxy.ts returns its HTML with status 403. Never indexed.
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("auth"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/forbidden",
    title: t.forbiddenTitle,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function ForbiddenPage() {
  return <ForbiddenView />;
}
