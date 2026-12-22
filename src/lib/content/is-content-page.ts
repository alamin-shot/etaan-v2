import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import type { ContentPageSlug } from "@/types/api/content";

export function isContentPage(slug: string): slug is ContentPageSlug {
  return CONTENT_PAGE_SLUGS.some((known) => known === slug);
}
