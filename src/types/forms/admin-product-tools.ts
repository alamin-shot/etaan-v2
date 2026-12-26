import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type { createCollectionFormSchema } from "@/validations/admin/collection-form-schema";

export type ProductToolsText = Messages["adminProductTools"];
export type CollectionFormValues = z.infer<
  ReturnType<typeof createCollectionFormSchema>
>;
export type CollectionItem = CollectionFormValues["products"][number];
