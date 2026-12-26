import type { z } from "zod";

import type {
  createNewGuideSchema,
  createNewPageSchema,
} from "@/validations/admin/own-content-form-schemas";
import type {
  adminPageListSchema,
  guideCreateSchema,
  pageCreateSchema,
} from "@/validations/api/admin/own-content-schemas";

export type NewPageValues = z.infer<ReturnType<typeof createNewPageSchema>>;
export type NewGuideValues = z.infer<ReturnType<typeof createNewGuideSchema>>;
export type AdminPageRow = z.infer<typeof adminPageListSchema>["items"][number];
export type PageCreate = z.infer<typeof pageCreateSchema>;
export type GuideCreate = z.infer<typeof guideCreateSchema>;
