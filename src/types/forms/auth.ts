import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createCodeSchema,
  createEmailLoginSchema,
  createEmailOnlySchema,
  createNewPasswordSchema,
  createPhoneSchema,
} from "@/validations/auth/login-form-schemas";
import type { createRegisterSchema } from "@/validations/auth/register-form-schema";

// Every auth form reads its texts from the `auth` dictionary (plan 14 §13).
export type AuthMessages = Messages["auth"];

export type PhoneFormValues = z.infer<ReturnType<typeof createPhoneSchema>>;
export type CodeFormValues = z.infer<ReturnType<typeof createCodeSchema>>;
export type EmailLoginValues = z.infer<
  ReturnType<typeof createEmailLoginSchema>
>;
export type EmailOnlyValues = z.infer<ReturnType<typeof createEmailOnlySchema>>;
export type NewPasswordValues = z.infer<
  ReturnType<typeof createNewPasswordSchema>
>;
export type RegisterValues = z.infer<ReturnType<typeof createRegisterSchema>>;
export type RegisterContact = RegisterValues["contact"];
