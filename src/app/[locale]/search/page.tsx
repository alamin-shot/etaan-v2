import type { Metadata } from "next";
import { SearchView } from "@/components/pages/search";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { buildMetadata } from "@/lib/seo/build-metadata";

// Search results are never indexed (D-042).
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const [t, seo] = await Promise.all([
    getDictionary(locale, "search"),
    getDictionary(locale, "seo"),
  ]);
  return buildMetadata({
    locale,
    path: "/search",
    title: t.title,
    description: seo.siteDescription,
    noindex: true,
  });
}

export default async function SearchPage({
  searchParams,
}: PageProps<"/[locale]/search">) {
  const locale = await getLocale();
  return <SearchView locale={locale} searchParams={searchParams} />;
}
