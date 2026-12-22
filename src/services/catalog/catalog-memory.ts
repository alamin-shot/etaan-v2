import "server-only";

import { CATALOG_MEMORY } from "@/constants/cache/lifetimes";
import { remember } from "@/lib/cache/remember";
import { getCategoryTree } from "@/services/catalog/get-category-tree";
import { getProductIndex } from "@/services/catalog/get-product-index";

// What proxy.ts knows about the catalogue: which products and categories exist and what their old
// addresses were (D-219, D-299).
export const productIndexMemory = remember(getProductIndex, CATALOG_MEMORY);
export const categoryTreeMemory = remember(getCategoryTree, CATALOG_MEMORY);
