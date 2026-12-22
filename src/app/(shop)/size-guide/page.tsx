import type { Metadata } from "next";
import { SizeGuideView } from "@/components/pages/size-guide";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { pageSeo } from "@/lib/seo/page-seo/page-seo";

// Staff can set the search text in the admin (L4, D-278).
export async function generateMetadata(): Promise<Metadata> {
  const seo = await pageSeo("size-guide");
  return seo ? buildMetadata(seo) : {};
}

export default function SizeGuidePage() {
  return <SizeGuideView />;
}
