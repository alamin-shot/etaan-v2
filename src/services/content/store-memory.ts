import "server-only";

import { CATALOG_MEMORY } from "@/constants/cache/lifetimes";
import { remember } from "@/lib/cache/remember";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { storeSchema } from "@/validations/api/admin/settings-schemas";

// The shop's details for proxy.ts (llms.txt), where Next.js's cache is not available (D-299).
export const storeMemory = remember(
  () => callDataSource({ method: "GET", path: "/content/store" }, storeSchema),
  CATALOG_MEMORY,
);
