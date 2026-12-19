import type { z } from "zod";

import type { AdminMessages } from "@/types/forms/admin";
import type { createProductFormSchema } from "@/validations/admin/product-form-schema";

export type ProductEditorText = AdminMessages["productEditor"];
export type ProductEditorErrors = ProductEditorText["errors"];

// The editor's form values: the API fields, prices null while empty (D-262).
export type ProductFormValues = z.infer<
  ReturnType<typeof createProductFormSchema>
>;
