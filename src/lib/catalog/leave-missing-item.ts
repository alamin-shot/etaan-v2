import "server-only";

import { notFound, permanentRedirect } from "next/navigation";

import { findCategory, findProduct } from "@/lib/catalog/find-catalog-item";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";
import type { CatalogKind } from "@/types/proxy/catalog-item";

async function find(kind: CatalogKind, path: string) {
  if (kind === "c") {
    const tree = await getCategoryTreeCached();
    return tree.ok ? findCategory(tree.data, path) : null;
  }
  const index = await getProductIndexCached();
  return index.ok ? findProduct(index.data, path) : null;
}

// A category or product page whose item is gone: on to its new address if it has one, else our 404.
// proxy.ts normally answers first; this covers the seconds until its list is new again (D-299).
export async function leaveMissingItem(
  kind: CatalogKind,
  path: string,
): Promise<never> {
  const item = await find(kind, path);
  if (item?.kind === "moved") permanentRedirect(item.to);
  notFound();
}
