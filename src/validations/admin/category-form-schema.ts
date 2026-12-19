import { z } from "zod";

import { CATEGORY_LIMITS as MAX } from "@/constants/admin/categories";
import { isSlug } from "@/lib/catalog/is-slug";
import type { CategoryEditorErrors } from "@/types/forms/admin-category";

// The category form (L3, D-268), with the API's limits. On edit, group and size set hold the
// saved values (not shown as fields), so the same schema checks both.
export const createCategoryFormSchema = (t: CategoryEditorErrors) =>
  z.object({
    parentId: z.string().min(1, t.group),
    sizeSet: z.string().min(1, t.sizeSet),
    name: z.string().trim().min(1, t.name).max(MAX.name, t.name),
    slug: z.string().refine(isSlug, t.slug),
    description: z.string().max(MAX.description, t.description),
    seoTitle: z.string().max(MAX.seoTitle, t.seoTitle),
    seoDescription: z.string().max(MAX.seoDescription, t.seoDescription),
    shown: z.boolean(),
  });
