import "server-only";

import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  arrangeSchema,
  arrangeWriteSchema,
} from "@/validations/api/admin/arrange-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Which products a category shows first (BACKEND-ADMIN §27).
export const STAFF_ARRANGE_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    module: "arrange",
    method: "PUT",
    pattern: "/products/arrange",
    permission: "categories.edit",
    body: arrangeWriteSchema,
    result: arrangeSchema,
    tags: ({ category }) => [
      cacheTags.listing(),
      cacheTags.category(category.id),
    ],
  }),
];
