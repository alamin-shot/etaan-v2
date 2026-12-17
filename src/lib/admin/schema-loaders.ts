import type { AdminOverviewText } from "@/types/components/shared/admin";
import type { StaffCodeText, StaffLoginText } from "@/types/forms/admin";

// Module-level loaders: the staff form schemas load on the first check (§3.1).
const forms = () => import("@/validations/admin/staff-login-form-schemas");

export const loadStaffLoginSchema = async (t: StaffLoginText) =>
  (await forms()).createStaffLoginSchema(t);

export const loadStaffCodeSchema = async (t: StaffCodeText) =>
  (await forms()).createStaffCodeSchema(t);

export const loadOverviewRangeSchema = async (t: AdminOverviewText) =>
  (
    await import("@/validations/admin/overview-range-schema")
  ).createOverviewRangeSchema(t);
