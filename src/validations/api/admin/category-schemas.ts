import { z } from "zod";

import {
  CATEGORY_LIMITS as MAX,
  CATEGORY_MOVES,
  CATEGORY_SCOPES,
} from "@/constants/admin/categories";
import { PHOTO_LIMITS } from "@/constants/admin/media";
import { CATEGORY_KINDS } from "@/constants/catalog/product-flags";
import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";
import { mediaIdSchema } from "@/validations/api/admin/media-schemas";

export const categoryPathSchema = z.string().refine(isCategoryPath);
// "admin" is the staff console's address (D-269): never a category's web address.
const categorySlugSchema = z
  .string()
  .refine((slug) => isSlug(slug) && slug !== "admin");
const option = z.object({ value: z.string(), label: z.string() });

// What every category has staff-editable text for (L3, D-268). Empty SEO = name/description.
const categoryTextSchema = z.object({
  name: z.string().trim().min(1).max(MAX.name),
  description: z.string().trim().max(MAX.description),
  seoTitle: z.string().trim().max(MAX.seoTitle),
  seoDescription: z.string().trim().max(MAX.seoDescription),
  // The picture for shared links (BACKEND-ADMIN §9); left out until the backend has it.
  image: z
    .object({
      mediaId: mediaIdSchema,
      alt: z.string().trim().min(1).max(PHOTO_LIMITS.alt),
    })
    .nullish(),
});

// POST /admin/categories: a shop category under a group; starts hidden from the menu.
export const categoryCreateSchema = categoryTextSchema.extend({
  parentId: categoryPathSchema,
  slug: categorySlugSchema,
  sizeSet: z.string().min(1).max(40),
});

// PATCH /admin/categories/{path}: slug and hidden only change on "full" rows.
export const categoryUpdateSchema = categoryTextSchema.extend({
  slug: categorySlugSchema,
  hidden: z.boolean(),
  version: z.int().positive(),
});

export const categoryMoveSchema = z.object({
  id: categoryPathSchema,
  direction: z.enum(CATEGORY_MOVES),
});

const shared = {
  id: z.string(),
  kind: z.enum(CATEGORY_KINDS),
  parentId: z.string().nullable(),
  hidden: z.boolean(),
  scope: z.enum(CATEGORY_SCOPES),
  productCount: z.int().min(0),
  deletable: z.boolean(),
};

// GET /admin/categories: every row in tree order, plus what "New category" offers.
export const adminCategoryListSchema = z.object({
  items: z.array(
    z.object({
      ...shared,
      name: z.string(),
      depth: z.int(),
      // For the SEO list (D-310); asked for in BACKEND-ADMIN.md, missing until then.
      seoTitle: z.string().optional(),
    }),
  ),
  groups: z.array(option),
  sizeSets: z.array(z.string()),
});

export const adminCategoryDetailSchema = categoryTextSchema.extend({
  ...shared,
  image: z
    .object({
      mediaId: z.string(),
      alt: z.string(),
      url: z.string().min(1),
      width: z.int().positive(),
      height: z.int().positive(),
    })
    .nullish(),
  slug: z.string(),
  sizeSet: z.string().nullable(),
  version: z.int().positive(),
  formerPaths: z.array(z.string()),
});
