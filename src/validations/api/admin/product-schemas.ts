import { z } from "zod";

import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import {
  DEFAULT_PRODUCT_SORT,
  PRODUCT_SORTS,
  PRODUCT_STOCK_FILTERS,
} from "@/constants/admin/products";
import {
  imageSchema,
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

// An empty URL param means "no filter" (D-255 idea, for list params).
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );

const code = z.string().regex(/^[a-z0-9_/-]{1,80}$/);

// GET /admin/products query (plan 17 §3); bad values fall back to "no filter" in the page parser.
export const adminProductQuerySchema = z.object({
  q: optional(z.string().trim().max(100)),
  status: optional(z.enum(PRODUCT_STATUSES)),
  category: optional(code),
  type: optional(code),
  season: optional(code),
  fit: optional(code),
  stock: optional(z.enum(PRODUCT_STOCK_FILTERS)),
  sort: optional(z.enum(PRODUCT_SORTS)).default(DEFAULT_PRODUCT_SORT),
  page: optional(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const adminProductRowSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  status: z.enum(PRODUCT_STATUSES),
  price: moneySchema,
  image: imageSchema.nullable(), // null: no photo yet (a new draft, L1)
  category: z.object({ id: z.string(), name: z.string() }),
  stock: z.enum(PRODUCT_STOCK_FILTERS),
  skuCount: z.int().nonnegative(),
  updatedAt: isoDateTimeSchema,
  deletable: z.boolean(), // a draft that was never published (D-257)
});

export const adminProductListSchema = z.object({
  items: z.array(adminProductRowSchema),
  page: z.int().positive(),
  pageSize: z.int().positive(),
  total: z.int().nonnegative(),
  // Counts over the whole catalogue, whatever the filters (D-273 Q8).
  summary: z.object({
    total: z.int().nonnegative(),
    active: z.int().nonnegative(),
    lowStock: z.int().nonnegative(),
    outOfStock: z.int().nonnegative(),
  }),
});
