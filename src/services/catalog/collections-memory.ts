import "server-only";

import { CATALOG_MEMORY } from "@/constants/cache/lifetimes";
import { remember } from "@/lib/cache/remember";
import { getCollections } from "@/services/catalog/get-collections";

// Which collections exist, for proxy.ts and the sitemap.
export const collectionsMemory = remember(getCollections, CATALOG_MEMORY);
