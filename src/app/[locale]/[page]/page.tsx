import type { Metadata } from "next";
import { ContentView } from "@/components/pages/content";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { isContentPage } from "@/lib/content/is-content-page";
import { getLocale } from "@/lib/i18n/get-locale";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getContentPageCached } from "@/services/content/get-content-page-cached";

// Content pages are prerendered per language; any other single segment shows our 404 page.
export function generateStaticParams() {
  return CONTENT_PAGE_SLUGS.map((page) => ({ page }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[page]">): Promise<Metadata> {
  const [locale, { page }] = await Promise.all([getLocale(), params]);
  if (!isContentPage(page)) return {};
  const result = await getContentPageCached(page, locale);
  if (!result.ok) return {};
  const { title, description } = result.data;
  return buildMetadata({ locale, path: `/${page}`, title, description });
}

export default async function ContentPage({
  params,
}: PageProps<"/[locale]/[page]">) {
  const [locale, { page }] = await Promise.all([getLocale(), params]);
  return <ContentView slug={page} locale={locale} />;
}
