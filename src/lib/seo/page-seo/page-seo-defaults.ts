import "server-only";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getContentPageCached } from "@/services/content/get-content-page-cached";
import type { PageSeoDefaults, SeoPageId } from "@/types/api/admin/page-seo";

// The text a page shows in search when nothing of its own is saved (L4, D-278): the home and
// size-guide texts, or a content page's title and description.
export async function pageSeoDefaults(
  id: SeoPageId,
): Promise<PageSeoDefaults | null> {
  if (id === "home") {
    const t = await getDictionary("seo");
    return { path: "", title: t.homeTitle, description: t.siteDescription };
  }
  if (id === "size-guide") {
    const [product, content] = await Promise.all([
      getDictionary("product"),
      getDictionary("content"),
    ]);
    return {
      path: "/size-guide",
      title: product.sizeGuide,
      description: content.sizeGuideDescription,
    };
  }
  const page = await getContentPageCached(id);
  if (!page.ok) return null;
  const { title, description } = page.data;
  return { path: `/${id}`, title, description };
}
