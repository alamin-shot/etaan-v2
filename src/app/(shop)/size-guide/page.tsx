import type { Metadata } from "next";
import { SizeGuideView } from "@/components/pages/size-guide";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [product, content] = await Promise.all([
    getDictionary("product"),
    getDictionary("content"),
  ]);
  return buildMetadata({
    path: "/size-guide",
    title: product.sizeGuide,
    description: content.sizeGuideDescription,
  });
}

export default function SizeGuidePage() {
  return <SizeGuideView />;
}
