import { z } from "zod";

import { MAX_BULK_IDS, MAX_EXPORT_ROWS } from "@/constants/admin/products";
import {
  adminProductQuerySchema,
  adminProductRowSchema,
} from "@/validations/api/admin/product-schemas";
import { moneySchema } from "@/validations/api/common-schemas";

const ids = z.array(z.string().min(1).max(80)).min(1).max(MAX_BULK_IDS);

// POST /admin/products/bulk (plan 17 §3): one action for up to 100 ticked products.
export const productBulkRequestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("publish"), ids }),
  z.object({ action: z.literal("archive"), ids }),
  z.object({
    action: z.literal("setCategory"),
    ids,
    categoryId: z.string().regex(/^[a-z0-9_/-]{1,80}$/),
  }),
]);

// Products that really changed (already in that state = left out), for the shop cache refresh.
export const productBulkResultSchema = z.object({
  updated: z.array(z.object({ id: z.string(), slug: z.string() })),
});

const option = z.object({ value: z.string(), label: z.string() });

// GET /admin/products/options: filter and "change category" choices, plus the editor's lists
// (D-262): main categories with their size set, Juniors age groups, palette colours, size sets.
export const productOptionsSchema = z.object({
  categories: z.array(option),
  types: z.array(option),
  seasons: z.array(option),
  fits: z.array(option),
  editorCategories: z.array(option.extend({ sizeSet: z.string() })),
  ageGroups: z.array(option.extend({ sizeSet: z.string().nullable() })),
  colours: z.array(option.extend({ swatch: z.string() })),
  sizeSets: z.record(z.string(), z.array(z.string())),
});

// GET /admin/products/export: the same filters (no page), or the ticked ids. The BFF writes CSV.
export const productExportQuerySchema = adminProductQuerySchema
  .omit({ page: true })
  .extend({
    ids: z.preprocess(
      (value) =>
        typeof value === "string" && value ? value.split(",") : undefined,
      ids.optional(),
    ),
  });

export const productExportRowSchema = adminProductRowSchema
  .omit({ image: true, skuCount: true, deletable: true, version: true })
  .extend({
    type: z.string(),
    fit: z.string(),
    season: z.string(),
    compareAtPrice: moneySchema.nullable(),
    colours: z.array(z.string()),
    sizes: z.array(z.string()),
  });

export const productExportSchema = z.object({
  items: z.array(productExportRowSchema).max(MAX_EXPORT_ROWS),
});
