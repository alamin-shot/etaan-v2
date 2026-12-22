import { categoryPaths } from "@/lib/catalog/category-paths";
import { movedCategory } from "@/lib/catalog/moved-category";
import type { CategoryTree, ProductIndex } from "@/types/api/catalog";
import type { CatalogItemCheck } from "@/types/proxy/catalog-item";

// Is this address in the list, or was it an item's former address (D-262, L3)?
export function findProduct(
  index: ProductIndex,
  slug: string,
): CatalogItemCheck {
  if (index.some((item) => item.slug === slug)) return { kind: "exists" };
  const moved = index.find((item) => item.formerSlugs?.includes(slug));
  return moved
    ? { kind: "moved", to: `/p/${moved.slug}` }
    : { kind: "missing" };
}

export function findCategory(
  tree: CategoryTree,
  path: string,
): CatalogItemCheck {
  if (categoryPaths(tree).includes(path)) return { kind: "exists" };
  const moved = movedCategory(tree, path);
  return moved ? { kind: "moved", to: `/c/${moved}` } : { kind: "missing" };
}
