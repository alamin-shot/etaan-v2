import type { z } from "zod";

import type { AdminMessages } from "@/types/forms/admin";
import type { createCategoryFormSchema } from "@/validations/admin/category-form-schema";

export type CategoryEditorText = AdminMessages["categoryEditor"];
export type CategoryEditorErrors = CategoryEditorText["errors"];
export type CategoriesText = AdminMessages["categories"];
export type CategoryFormValues = z.infer<
  ReturnType<typeof createCategoryFormSchema>
>;
