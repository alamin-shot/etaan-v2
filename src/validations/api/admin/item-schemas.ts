import { z } from "zod";

import { ITEM_KIND_IDS, ITEMS_AT_ONCE } from "@/constants/admin/items";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

const id = z.string().min(1).max(120);
const kind = z.enum(ITEM_KIND_IDS);

// POST /admin/items/{kind}/{action} (BACKEND-ADMIN §22).
export const itemIdsSchema = z.object({
  ids: z.array(id).min(1).max(ITEMS_AT_ONCE),
});

/** Where something is used; `kind` picks the page to link to. */
export const itemUseSchema = z.object({
  kind: z.string().max(40),
  id: z.string().max(120),
  label: z.string(),
});

export const itemChangeSchema = z.object({
  /** `newId`: the copy; null for every other action. */
  done: z.array(z.object({ id, name: z.string(), newId: id.nullable() })),
  failed: z.array(
    z.object({
      id,
      name: z.string(),
      code: z.string(),
      uses: z.array(itemUseSchema),
    }),
  ),
});

export const binQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  kind: emptyIsUnset(kind),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

// GET /admin/bin: newest first; only kinds this person may delete.
export const binItemSchema = z.object({
  kind,
  id,
  name: z.string(),
  deletedAt: isoDateTimeSchema,
  deletedBy: z.string(),
  /** Gone for good from here on: 30 days later. */
  goesAt: isoDateTimeSchema,
});
export const binListSchema = listOf(binItemSchema);
