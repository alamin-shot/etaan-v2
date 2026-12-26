import type { z } from "zod";

import type { createChoiceListSchema } from "@/validations/admin/choice-list-form-schema";

export type ChoiceListValues = z.infer<
  ReturnType<typeof createChoiceListSchema>
>;
export type ChoiceListRules = Parameters<typeof createChoiceListSchema>[0];
