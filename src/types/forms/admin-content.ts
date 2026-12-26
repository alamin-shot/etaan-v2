import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type { createHomeFormSchema } from "@/validations/admin/content-form-schemas";
import type {
  createAnnouncementFormSchema,
  createPageFormSchema,
  createSizeGuideFormSchema,
} from "@/validations/admin/content-text-schemas";

export type ContentText = Messages["adminContent"];
export type ContentErrors = ContentText["errors"];
export type HomeFormValues = z.infer<ReturnType<typeof createHomeFormSchema>>;
export type HomeSectionValues = HomeFormValues["sections"][number];
export type AnnouncementFormValues = z.infer<
  ReturnType<typeof createAnnouncementFormSchema>
>;
export type PageFormValues = z.infer<ReturnType<typeof createPageFormSchema>>;
export type SizeGuideFormValues = z.infer<
  ReturnType<typeof createSizeGuideFormSchema>
>;
