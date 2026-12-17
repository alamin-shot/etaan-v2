import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createStaffCodeSchema,
  createStaffLoginSchema,
} from "@/validations/admin/staff-login-form-schemas";

export type AdminMessages = Messages["admin"];
export type StaffLoginText = AdminMessages["login"];
export type StaffCodeText = AdminMessages["twoFactor"];

export type StaffLoginValues = z.infer<
  ReturnType<typeof createStaffLoginSchema>
>;
export type StaffCodeValues = z.infer<ReturnType<typeof createStaffCodeSchema>>;

export type OverviewRangeValues = { from: string; to: string };
