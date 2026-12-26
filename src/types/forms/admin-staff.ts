import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createAcceptInviteFormSchema,
  createStaffEditFormSchema,
  createStaffInviteFormSchema,
} from "@/validations/admin/staff-form-schemas";

export type StaffText = Messages["adminStaff"];
export type StaffErrors = StaffText["errors"];
export type StaffInviteValues = z.infer<
  ReturnType<typeof createStaffInviteFormSchema>
>;
export type StaffEditValues = z.infer<
  ReturnType<typeof createStaffEditFormSchema>
>;
export type AcceptInviteValues = z.infer<
  ReturnType<typeof createAcceptInviteFormSchema>
>;
