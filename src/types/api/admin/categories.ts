import type { z } from "zod";

import type {
  adminCategoryDetailSchema,
  adminCategoryListSchema,
  categoryCreateSchema,
  categoryMoveSchema,
  categoryUpdateSchema,
} from "@/validations/api/admin/category-schemas";

export type AdminCategoryList = z.infer<typeof adminCategoryListSchema>;
export type AdminCategoryRow = AdminCategoryList["items"][number];
export type AdminCategoryDetail = z.infer<typeof adminCategoryDetailSchema>;
export type CategoryCreate = z.infer<typeof categoryCreateSchema>;
export type CategoryUpdate = z.infer<typeof categoryUpdateSchema>;
export type CategoryMove = z.infer<typeof categoryMoveSchema>;
