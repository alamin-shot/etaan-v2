import { z } from "zod";

import { MESSAGE_LIMITS as MAX } from "@/constants/admin/messages";
import {
  FIELD_LIST,
  hasOnlyKnownFields,
} from "@/lib/admin/messages/message-fields";
import { fill } from "@/lib/text/fill";
import type { Messages } from "@/types/i18n/messages";

export const createMessageFormSchema = (
  t: Messages["adminWork"]["messages"]["errors"],
) =>
  z.object({
    name: z.string().trim().min(1, t.name).max(MAX.name, t.name),
    text: z
      .string()
      .trim()
      .min(1, t.text)
      .max(MAX.text, t.text)
      .refine(hasOnlyKnownFields, fill(t.field, { fields: FIELD_LIST })),
  });
