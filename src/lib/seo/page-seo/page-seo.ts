import "server-only";

import { pageSeoDefaults } from "@/lib/seo/page-seo/page-seo-defaults";
import { getPageSeoCached } from "@/services/content/get-page-seo-cached";
import type { PageSeoDefaults, SeoPageId } from "@/types/api/admin/page-seo";

// A page's search title and description (L4, D-278): staff text where saved, else its own text.
// If the saved texts can't be read, the page keeps its own text. null = the page doesn't exist.
export async function pageSeo(id: SeoPageId): Promise<PageSeoDefaults | null> {
  const [defaults, saved] = await Promise.all([
    pageSeoDefaults(id),
    getPageSeoCached(),
  ]);
  if (!defaults) return null;
  const own = saved.ok ? saved.data.pages[id] : undefined;
  return {
    path: defaults.path,
    title: own?.title || defaults.title,
    description: own?.description || defaults.description,
  };
}
