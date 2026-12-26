import "server-only";

import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { categoryNames } from "@/lib/admin/content/category-names";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getCollections } from "@/services/catalog/get-collections";
import { getOwnPages } from "@/services/content/get-own-pages";
import type { FilterOption } from "@/types/components/shared/admin-filters";

// Where a menu link can lead: every category, collection and page of the shop.
export async function linkTargets(): Promise<FilterOption[]> {
  const [tree, own, collections, content, footer] = await Promise.all([
    getCategoryTreeCached(),
    getOwnPages(),
    getCollections(),
    getDictionary("adminContent"),
    getDictionary("footer"),
  ]);
  const page = (slug: string, label: string) => ({ value: `/${slug}`, label });
  return [
    ...(tree.ok ? categoryNames(tree.data) : []).map(({ value, label }) =>
      page(`c/${value}`, label),
    ),
    ...(collections.ok ? collections.data : []).map(({ id, name }) =>
      page(`collections/${id}`, name),
    ),
    ...CONTENT_PAGE_SLUGS.map((slug) => page(slug, content.pages[slug])),
    ...(own.ok ? own.data : []).map(({ slug, title }) => page(slug, title)),
    page("size-guide", footer.sizeGuide),
    page("track", footer.track),
  ];
}
