import "server-only";

import { CONTENT_MEMORY } from "@/constants/cache/lifetimes";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { remember } from "@/lib/cache/remember";
import { getContentPage } from "@/services/content/get-content-page";
import { getOwnPages } from "@/services/content/get-own-pages";
import type { ContentPage } from "@/types/api/content";
import type { Result } from "@/types/api/result";

// All content pages (FAQ, shipping, …) for the sitemap and llms.txt. One that fails is left out.
async function loadContentPages(): Promise<Result<ContentPage[]>> {
  const own = await getOwnPages();
  const slugs = own.ok ? own.data.map(({ slug }) => slug) : [];
  const pages = await Promise.all(
    [...CONTENT_PAGE_SLUGS, ...slugs].map((slug) => getContentPage(slug)),
  );
  return {
    ok: true,
    data: pages.flatMap((page) => (page.ok ? [page.data] : [])),
    meta: undefined,
  };
}

export const contentPagesMemory = remember(loadContentPages, CONTENT_MEMORY);
