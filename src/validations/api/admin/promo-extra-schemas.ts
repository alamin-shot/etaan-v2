import { z } from "zod";

import {
  DISCOUNT_LIMITS as MAX,
  DISCOUNT_SCOPES,
} from "@/constants/admin/discounts";
import { imageSchema, pathSchema } from "@/validations/api/common-schemas";

const id = z.string().min(1).max(120);

// Plan 27: what a code works on. Missing = the whole shop, or a backend without it.
const scopeFields = z.object({
  type: z.enum(DISCOUNT_SCOPES),
  ids: z.array(id).max(MAX.items),
});

export const scopeSchema = scopeFields.extend({
  /** The names of chosen products, for the editor. */
  products: z.array(z.object({ productId: id, name: z.string() })).optional(),
});

export const scopeWriteSchema = scopeFields.refine(
  ({ type, ids }) => (type === "all") === (ids.length === 0),
  { path: ["ids"] },
);

const pictures = z.object({
  desktopImage: imageSchema,
  mobileImage: imageSchema,
});

// A flash sale's picture opens the sale; a code's picture has its own link.
export const saleBannerSchema = pictures.nullish();
export const codeBannerSchema = pictures.extend({ href: pathSchema }).nullish();

// GET /admin/promotions/category-products?categoryId
export const saleProductsQuerySchema = z.object({ categoryId: id });

export const saleProductsSchema = z.object({
  items: z
    .array(
      z.object({
        productId: id,
        name: z.string(),
        price: z.object({ amount: z.int().nonnegative() }),
      }),
    )
    .max(MAX.items),
  total: z.int().nonnegative(),
});
