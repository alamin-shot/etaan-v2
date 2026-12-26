import { z } from "zod";

import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import {
  DEFAULT_PRODUCT_SORT,
  DEFAULT_STOCK_TAB,
  PRODUCT_SORTS,
  PRODUCT_STOCK_FILTERS,
  STOCK_TABS,
} from "@/constants/admin/products";
import { emptyIsUnset as optional } from "@/validations/api/admin/list-query";
import {
  imageSchema,
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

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

// The stock page's URL (plan 24 C); it reads the same list.
export const stockQuerySchema = adminProductQuerySchema
  .pick({ q: true, category: true, page: true })
  .extend({ stock: optional(z.enum(STOCK_TABS)).default(DEFAULT_STOCK_TAB) });

export const adminProductRowSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  status: z.enum(PRODUCT_STATUSES),
  price: moneySchema,
  // For changes in the list itself (BACKEND-ADMIN §28); missing until the backend has them.
  compareAtPrice: moneySchema.nullable().optional(),
  version: z.int().positive().optional(),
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
