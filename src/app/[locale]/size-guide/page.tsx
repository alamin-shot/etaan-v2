import type { Metadata } from "next";
import { SizeGuideView } from "@/components/pages/size-guide";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { buildMetadata } from "@/lib/seo/build-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const [product, content] = await Promise.all([
    getDictionary(locale, "product"),
    getDictionary(locale, "content"),
  ]);
  return buildMetadata({
    locale,
    path: "/size-guide",
    title: product.sizeGuide,
    description: content.sizeGuideDescription,
  });
}

export default async function SizeGuidePage() {
  return <SizeGuideView locale={await getLocale()} />;
}
