import type { Metadata } from "next";
import { HomeContentView } from "@/components/pages/home";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary("seo");
  return buildMetadata({
    path: "",
    title: t.homeTitle,
    description: t.siteDescription,
  });
}

// Static home page (prerendered; content cached for hours, tag "home").
export default function HomePage() {
  return <HomeContentView />;
}
