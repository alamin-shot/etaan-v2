import type { Metadata } from "next";
import { ContentView } from "@/components/pages/content";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { isContentPage } from "@/lib/content/is-content-page";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getContentPageCached } from "@/services/content/get-content-page-cached";

// Content pages are prerendered; any other single segment shows our 404 page.
export function generateStaticParams() {
  return CONTENT_PAGE_SLUGS.map((page) => ({ page }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  if (!isContentPage(page)) return {};
  const result = await getContentPageCached(page);
  if (!result.ok) return {};
  const { title, description } = result.data;
  return buildMetadata({ path: `/${page}`, title, description });
}

export default async function ContentPage({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  return <ContentView slug={page} />;
}
