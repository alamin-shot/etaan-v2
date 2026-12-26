import "server-only";

import { CATALOG_MEMORY } from "@/constants/cache/lifetimes";
import { remember } from "@/lib/cache/remember";
import { getOwnPages } from "@/services/content/get-own-pages";

// Which pages staff added, for proxy.ts: a real 404 for the others.
export const ownPagesMemory = remember(getOwnPages, CATALOG_MEMORY);
