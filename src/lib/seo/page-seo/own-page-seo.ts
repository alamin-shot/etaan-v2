import "server-only";

import { isShopPage } from "@/lib/content/is-shop-page";
import { getContentPageCached } from "@/services/content/get-content-page-cached";
import type { PageSeoDefaults } from "@/types/api/admin/page-seo";

// A page staff added: its own title and description are its search text.
export async function ownPageSeo(
  slug: string,
): Promise<PageSeoDefaults | null> {
  if (!isShopPage(slug)) return null;
  const page = await getContentPageCached(slug);
  if (!page.ok) return null;
  const { title, description } = page.data;
  return { path: `/${slug}`, title, description };
}
