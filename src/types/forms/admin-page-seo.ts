import type { z } from "zod";

import type { AdminMessages } from "@/types/forms/admin";
import type { createPageSeoFormSchema } from "@/validations/admin/page-seo-form-schema";

export type SeoText = AdminMessages["seo"];
export type SeoFieldsText = AdminMessages["seoFields"];
export type PageSeoEditorText = SeoText["editor"];
export type PageSeoEditorErrors = PageSeoEditorText["errors"];
export type PageSeoFormValues = z.infer<
  ReturnType<typeof createPageSeoFormSchema>
>;
