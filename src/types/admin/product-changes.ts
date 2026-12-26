import type { z } from "zod";

import type productChanges from "@/messages/en/admin-product-changes.json";
import type {
  changeListSchema,
  changePreviewRequestSchema,
  changePreviewSchema,
  changeRequestSchema,
  productChangeSchema,
} from "@/validations/api/admin/product-change-schemas";
import type { quickEditSchema } from "@/validations/api/admin/quick-edit-schemas";

export type ProductChange = z.output<typeof productChangeSchema>;
export type ChangePreviewRequest = z.output<typeof changePreviewRequestSchema>;
export type ChangePreview = z.output<typeof changePreviewSchema>;
export type ChangePreviewItem = ChangePreview["items"][number];
export type ChangeRequest = z.output<typeof changeRequestSchema>;
export type ChangeList = z.output<typeof changeListSchema>;
export type ChangeEntry = ChangeList["items"][number];
export type QuickEdit = z.output<typeof quickEditSchema>;

export type ProductChangesText = typeof productChanges;
