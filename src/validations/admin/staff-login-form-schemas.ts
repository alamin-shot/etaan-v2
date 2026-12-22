import { z } from "zod";

import type { StaffCodeText, StaffLoginText } from "@/types/forms/admin";

// Client-side rules for the staff sign-in forms (§7.2); the server handlers check again.
export const createStaffLoginSchema = (t: StaffLoginText) =>
  z.object({
    email: z
      .string()
      .trim()
      .pipe(z.email(t.emailInvalid).max(254, t.emailInvalid)),
    password: z
      .string()
      .min(1, t.passwordRequired)
      .max(200, t.passwordRequired),
  });

export const createStaffCodeSchema = (t: StaffCodeText) =>
  z.object({
    code: z
      .string()
      .trim()
      .regex(/^\d{6}$/, t.codeInvalid),
  });
