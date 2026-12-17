import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createCodeSchema,
  createContactSchema,
} from "@/validations/auth/login-form-schemas";

// Every auth form reads its texts from the `auth` dictionary (plan 14 §13).
export type AuthMessages = Messages["auth"];

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
export type CodeFormValues = z.infer<ReturnType<typeof createCodeSchema>>;
