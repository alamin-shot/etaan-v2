import { z } from "zod";

import { CHOICE_LIMITS, LIST_KINDS } from "@/constants/admin/lists";

const text = (max: number) => z.string().trim().min(1).max(max);

/** The id of an entry; staff see its name. */
export const choiceIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,60}$/);

const fields = {
  name: text(CHOICE_LIMITS.name),
  hidden: z.boolean(),
  /** Colours only. */
  swatch: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional(),
  /** Size sets only, in the order of the shop. */
  sizes: z
    .array(text(CHOICE_LIMITS.size))
    .min(1)
    .max(CHOICE_LIMITS.sizes)
    .optional(),
};

// One list (BACKEND-ADMIN §24); `uses`: how many products, orders, expenses or returns have it.
export const choiceListSchema = z.object({
  kind: z.enum(LIST_KINDS),
  version: z.int().positive(),
  items: z.array(
    z.object({ id: choiceIdSchema, uses: z.int().nonnegative(), ...fields }),
  ),
});

// GET /admin/lists: all of them, for every signed-in person.
export const choiceListsSchema = z.object({
  lists: z.array(choiceListSchema),
});

// PUT /admin/lists/{kind}: the whole list in order; id null: a new entry.
export const choiceListWriteSchema = z.object({
  version: z.int().positive(),
  items: z
    .array(z.object({ id: choiceIdSchema.nullable(), ...fields }))
    .min(1)
    .max(CHOICE_LIMITS.items),
});

// POST /admin/lists/{kind}: one new entry at the end of the list.
export const choiceAddSchema = z.object({
  name: fields.name,
  swatch: fields.swatch,
});
export const choiceAddedSchema = z.object({
  id: choiceIdSchema,
  name: z.string(),
});
