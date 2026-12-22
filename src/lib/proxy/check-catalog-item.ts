import type { NextRequest } from "next/server";

import { findCategory, findProduct } from "@/lib/catalog/find-catalog-item";
import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";
import {
  categoryTreeMemory,
  productIndexMemory,
} from "@/services/catalog/catalog-memory";
import type { Memory } from "@/types/cache/memory";
import type { CatalogItemCheck } from "@/types/proxy/catalog-item";

// An address the list doesn't have may be brand new: look once more in a newer list before saying
// "missing". No list at all (backend down) counts as "exists": an outage must never turn real pages
// into 404s.
async function lookUp<T>(
  memory: Memory<T>,
  find: (list: T) => CatalogItemCheck,
): Promise<CatalogItemCheck> {
  const known = await memory.current();
  if (known === null) return { kind: "exists" };
  const item = find(known);
  if (item.kind !== "missing") return item;
  const newer = await memory.recheck();
  return newer === null ? item : find(newer);
}

// /c/<path> or /p/<slug> that is not in the catalogue (D-219), or an item's former address (308,
// D-262). Right after a change of address the page itself sends visitors on (lib/catalog/leave-missing-item).
export async function checkCatalogItem(
  request: NextRequest,
): Promise<CatalogItemCheck> {
  const [, kind, ...rest] = request.nextUrl.pathname
    .replace(/\/+$/, "")
    .split("/");
  const path = rest.join("/");
  if (kind === "c") {
    if (!isCategoryPath(path)) return { kind: "missing" };
    return lookUp(categoryTreeMemory, (tree) => findCategory(tree, path));
  }
  if (kind === "p") {
    if (!isSlug(path)) return { kind: "missing" };
    return lookUp(productIndexMemory, (index) => findProduct(index, path));
  }
  return { kind: "exists" };
}
