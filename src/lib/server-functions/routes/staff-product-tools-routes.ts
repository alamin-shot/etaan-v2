import "server-only";

import { z } from "zod";

import { IMPORT_LIMITS } from "@/constants/admin/product-tools";
import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  collectionSchema,
  collectionUpdateSchema,
  collectionWriteSchema,
} from "@/validations/api/admin/collection-schemas";
import {
  productImportResultSchema,
  productImportSchema,
} from "@/validations/api/admin/product-import-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// A collection only shows in product rows, which are listings.
const collection = {
  module: "productTools",
  result: collectionSchema,
  tags: () => [cacheTags.listing()],
} as const;

// Import and collections (BACKEND-ADMIN §17).
export const STAFF_PRODUCT_TOOLS_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    module: "productTools",
    method: "POST",
    pattern: "/products/import",
    permission: "products.create",
    body: productImportSchema,
    bodyBytes: IMPORT_LIMITS.bodyBytes,
    result: productImportResultSchema,
    keyed: true,
  }),
  moduleWrite({
    ...collection,
    method: "POST",
    pattern: "/collections",
    permission: "categories.create",
    body: collectionWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...collection,
    method: "PATCH",
    pattern: "/collections/:id",
    permission: "categories.edit",
    body: collectionUpdateSchema,
  }),
  moduleWrite({
    module: "productTools",
    method: "DELETE",
    pattern: "/collections/:id",
    permission: "categories.delete",
    result: z.undefined(),
    tags: () => [cacheTags.listing()],
  }),
];
