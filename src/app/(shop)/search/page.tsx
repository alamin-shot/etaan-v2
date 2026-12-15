import type { Metadata } from "next";
import { SearchView } from "@/components/pages/search";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Search results are never indexed (D-042).
export async function generateMetadata(): Promise<Metadata> {
  const [t, seo] = await Promise.all([
    getDictionary("search"),
    getDictionary("seo"),
  ]);
  return buildMetadata({
    path: "/search",
    title: t.title,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return <SearchView searchParams={searchParams} />;
}
