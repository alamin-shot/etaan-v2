import "server-only";

import { productTags } from "@/lib/cache/catalog-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  changePreviewRequestSchema,
  changePreviewSchema,
  changeRequestSchema,
  changeResultSchema,
} from "@/validations/api/admin/product-change-schemas";
import {
  quickEditResultSchema,
  quickEditSchema,
} from "@/validations/api/admin/quick-edit-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const many = {
  module: "productChanges",
  method: "POST",
  permission: "products.approve",
} as const;

// Many products at once, and one from the list (BACKEND-ADMIN §28).
export const STAFF_PRODUCT_CHANGE_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...many,
    pattern: "/products/changes/preview",
    body: changePreviewRequestSchema,
    result: changePreviewSchema,
  }),
  moduleWrite({
    ...many,
    pattern: "/products/changes",
    body: changeRequestSchema,
    result: changeResultSchema,
    keyed: true,
    tags: ({ updated }) => updated.flatMap((one) => productTags(one)),
  }),
  moduleWrite({
    ...many,
    pattern: "/products/changes/:id/back",
    result: changeResultSchema,
    keyed: true,
    tags: ({ updated }) => updated.flatMap((one) => productTags(one)),
  }),
  moduleWrite({
    module: "productChanges",
    method: "PATCH",
    pattern: "/products/:id/quick",
    permission: "products.edit",
    body: quickEditSchema,
    result: quickEditResultSchema,
    tags: (saved) => productTags(saved),
  }),
];
