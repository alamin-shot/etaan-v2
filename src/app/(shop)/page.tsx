import type { Metadata } from "next";
import { HomeContentView } from "@/components/pages/home";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { pageSeo } from "@/lib/seo/page-seo/page-seo";

// Staff can set the search text in the admin (L4, D-278).
export async function generateMetadata(): Promise<Metadata> {
  const seo = await pageSeo("home");
  return seo ? buildMetadata(seo) : {};
}

// Static home page (prerendered; content cached for hours, tag "home").
export default function HomePage() {
  return <HomeContentView />;
}
