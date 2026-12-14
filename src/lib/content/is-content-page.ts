import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";

export function isContentPage(slug: string) {
  return CONTENT_PAGE_SLUGS.some((known) => known === slug);
}
