import { z } from "zod";

import { STAFF_LIMITS } from "@/constants/admin/staff";
import { emailSchema } from "@/validations/api/auth/fields";
import type { StaffErrors } from "@/types/forms/admin-staff";

const fields = (t: StaffErrors) => ({
  name: z.string().trim().min(1, t.name).max(STAFF_LIMITS.name, t.name),
  role: z.string().min(1, t.role),
});

export const createStaffInviteFormSchema = (t: StaffErrors) =>
  z.object({
    ...fields(t),
    email: z
      .string()
      .trim()
      .refine((value) => emailSchema.safeParse(value).success, t.email),
  });

export const createStaffEditFormSchema = (t: StaffErrors) =>
  z.object({ ...fields(t), active: z.boolean() });

export const createAcceptInviteFormSchema = (t: StaffErrors) =>
  z.object({
    password: z
      .string()
      .min(STAFF_LIMITS.passwordMin, t.password)
      .max(STAFF_LIMITS.passwordMax, t.password),
  });
