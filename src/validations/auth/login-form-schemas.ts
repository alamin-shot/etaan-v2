import { z } from "zod";

import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type { AuthMessages } from "@/types/forms/auth";

// Client-side form rules (§7.2); the /api handlers validate again with the contract schemas.
export const createPhoneSchema = (t: AuthMessages) =>
  z.object({
    phone: z
      .string()
      .trim()
      .min(1, t.required)
      .refine((value) => toBdPhone(value) !== null, t.phoneInvalid),
  });

export const createCodeSchema = (t: AuthMessages) =>
  z.object({
    code: z
      .string()
      .trim()
      .regex(/^\d{6}$/, t.codeInvalid),
    remember: z.boolean(),
  });

const emailField = (t: AuthMessages) =>
  z.string().trim().min(1, t.required).pipe(z.email(t.emailInvalid).max(254));

export const createEmailLoginSchema = (t: AuthMessages) =>
  z.object({
    email: emailField(t),
    password: z.string().min(1, t.required).max(128),
    remember: z.boolean(),
  });

export const createEmailOnlySchema = (t: AuthMessages) =>
  z.object({ email: emailField(t) });

export const newPasswordField = (t: AuthMessages) =>
  z.string().min(1, t.required).min(8, t.passwordShort).max(128);

export const createNewPasswordSchema = (t: AuthMessages) =>
  z.object({ password: newPasswordField(t) });

export { emailField };
