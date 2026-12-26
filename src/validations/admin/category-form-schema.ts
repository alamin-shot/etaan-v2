import { z } from "zod";

import { CATEGORY_LIMITS as MAX } from "@/constants/admin/categories";
import { formImageSchema } from "@/validations/admin/form-image-schema";
import type { CategoryEditorErrors } from "@/types/forms/admin-category";

// The category form (L3, D-268), with the API's limits. On edit, group and size set hold the
// saved values (not shown as fields), so the same schema checks both.
export const createCategoryFormSchema = (t: CategoryEditorErrors) =>
  z.object({
    parentId: z.string().min(1, t.group),
    sizeSet: z.string().min(1, t.sizeSet),
    name: z.string().trim().min(1, t.name).max(MAX.name, t.name),
    /** Kept from the saved one; a new one gets it from its name (D-328). */
    slug: z.string(),
    description: z.string().max(MAX.description, t.description),
    seoTitle: z.string().max(MAX.seoTitle, t.seoTitle),
    seoDescription: z.string().max(MAX.seoDescription, t.seoDescription),
    image: formImageSchema
      .extend({
        alt: z.string().trim().min(1, t.imageAlt).max(200, t.imageAlt),
      })
      .nullable(),
    shown: z.boolean(),
  });
