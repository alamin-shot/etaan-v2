import "server-only";

import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  choiceAddedSchema,
  choiceAddSchema,
  choiceListSchema,
  choiceListWriteSchema,
} from "@/validations/api/admin/choice-list-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// The shop's own lists (BACKEND-ADMIN §24). Their names show in the shop's filters.
export const STAFF_LIST_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    module: "lists",
    method: "PUT",
    pattern: "/lists/:kind",
    permission: "settings.edit",
    body: choiceListWriteSchema,
    result: choiceListSchema,
    tags: () => [cacheTags.listing(), cacheTags.categoryIndex()],
  }),
  moduleWrite({
    module: "lists",
    method: "POST",
    pattern: "/lists/:kind",
    permission: "settings.edit",
    body: choiceAddSchema,
    result: choiceAddedSchema,
    keyed: true,
  }),
];
