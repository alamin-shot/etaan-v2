import "server-only";

import {
  ITEM_ACTIONS,
  ITEM_KIND_IDS,
  ITEM_KINDS,
} from "@/constants/admin/items";
import { itemPermission } from "@/lib/admin/items/item-permission";
import { itemTags } from "@/lib/admin/items/item-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  itemChangeSchema,
  itemIdsSchema,
} from "@/validations/api/admin/item-schemas";
import type { ItemAction } from "@/types/admin/items";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Switch on or off, copy, delete into the bin and restore, for every kind (BACKEND-ADMIN §22).
export const STAFF_ITEM_ROUTES: readonly ServerRoute[] = ITEM_KIND_IDS.flatMap(
  (kind) => {
    const known: readonly ItemAction[] = ITEM_KINDS[kind].actions;
    return ITEM_ACTIONS.filter(
      (action) => action === "restore" || known.includes(action),
    ).map((action) =>
      moduleWrite({
        module: "listTools",
        method: "POST",
        pattern: `/items/${kind}/${action}`,
        permission: itemPermission(kind, action),
        body: itemIdsSchema,
        result: itemChangeSchema,
        keyed: true,
        tags: (saved) => itemTags(kind, saved),
      }),
    );
  },
);
