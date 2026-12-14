import type { Metadata } from "next";
import { NotFoundView } from "@/components/shared/not-found-view";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// Static 404 page. proxy.ts returns its HTML with status 404 for unknown storefront URLs (D-181);
// visiting it directly is also a 404 (it is not a known route).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary(await getLocale(), "seo");
  return { title: t.notFoundTitle, robots: { index: false, follow: true } };
}

export default function PageNotFound() {
  return <NotFoundView />;
}
