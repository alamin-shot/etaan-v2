import { adminRequest } from "@/lib/admin/http/admin-request";
import { itemChangeSchema } from "@/validations/api/admin/item-schemas";
import type { ItemAction, ItemKind } from "@/types/admin/items";

// One action on one or many things of a kind (BACKEND-ADMIN §22).
export const changeItems = (
  kind: ItemKind,
  action: ItemAction,
  ids: readonly string[],
  idempotencyKey: string,
) =>
  adminRequest(
    {
      method: "POST",
      url: `/items/${kind}/${action}`,
      data: { ids },
      idempotencyKey,
    },
    itemChangeSchema,
  );
