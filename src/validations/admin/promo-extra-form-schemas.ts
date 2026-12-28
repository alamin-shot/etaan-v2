import { z } from "zod";

import {
  DISCOUNT_LIMITS as MAX,
  DISCOUNT_SCOPES,
} from "@/constants/admin/discounts";
import { formImageSchema } from "@/validations/admin/form-image-schema";
import type { DiscountErrors } from "@/types/forms/admin-discount";

const isPath = (text: string) => /^\/(?!\/)\S*$/.test(text);

// Nothing (null) while the backend doesn't have these fields (`promoTools`).
export const scopeFormSchema = (t: DiscountErrors) =>
  z
    .object({
      type: z.enum(DISCOUNT_SCOPES),
      products: z.array(z.object({ productId: z.string(), name: z.string() })),
      categories: z.array(z.object({ id: z.string(), chosen: z.boolean() })),
    })
    .refine(
      ({ type, products }) =>
        type !== "products" ||
        (products.length > 0 && products.length <= MAX.items),
      { path: ["products"], message: t.scopeProducts },
    )
    .refine(
      ({ type, categories }) =>
        type !== "categories" || categories.some(({ chosen }) => chosen),
      { path: ["categories"], message: t.scopeCategories },
    )
    .nullish();

// Two pictures or none; with `withLink` they need an address in the shop.
export const bannerFormSchema = (t: DiscountErrors, withLink: boolean) =>
  z
    .object({
      desktopImage: formImageSchema.nullable(),
      mobileImage: formImageSchema.nullable(),
      href: z.string().trim(),
    })
    .superRefine((v, ctx) => {
      if (!v.desktopImage && !v.mobileImage) return;
      for (const name of ["desktopImage", "mobileImage"] as const) {
        const image = v[name];
        if (!image?.alt)
          ctx.addIssue({
            code: "custom",
            path: image ? [name, "alt"] : [name],
            message: t.picture,
          });
      }
      if (withLink && !isPath(v.href))
        ctx.addIssue({ code: "custom", path: ["href"], message: t.href });
    })
    .nullish();
