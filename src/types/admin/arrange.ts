import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  arrangeSchema,
  arrangeWriteSchema,
} from "@/validations/api/admin/arrange-schemas";

export type Arrange = z.infer<typeof arrangeSchema>;
export type ArrangeWrite = z.infer<typeof arrangeWriteSchema>;
export type ArrangeText = Messages["adminProductTools"]["arrange"];
