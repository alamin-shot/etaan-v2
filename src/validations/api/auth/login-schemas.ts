import { z } from "zod";

import {
  bdPhoneSchema,
  emailSchema,
  passwordSchema,
} from "@/validations/api/auth/fields";

// POST /auth/login: email or phone, with the password; remember-me default on (D-088).
export const loginRequestSchema = z
  .object({
    email: emailSchema.optional(),
    phone: bdPhoneSchema.optional(),
    password: z.string().min(1).max(128),
    remember: z.boolean().default(true),
  })
  .refine((v) => Boolean(v.email) !== Boolean(v.phone), {
    message: "EMAIL_OR_PHONE",
    path: ["email"],
  });

// POST /auth/register (D-141): terms must be accepted; email or phone (or both).
export const registerRequestSchema = z
  .object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    email: emailSchema.optional(),
    phone: bdPhoneSchema.optional(),
    password: passwordSchema,
    acceptTerms: z.boolean(),
  })
  .refine((v) => Boolean(v.email || v.phone), {
    message: "EMAIL_OR_PHONE",
    path: ["email"],
  });

// POST /auth/logout (D-020): drafts are kept when the session expired.
export const logoutRequestSchema = z.object({
  reason: z.enum(["user", "expired"]),
});
