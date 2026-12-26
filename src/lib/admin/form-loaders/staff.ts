import type { StaffErrors } from "@/types/forms/admin-staff";

const forms = () => import("@/validations/admin/staff-form-schemas");

export const loadStaffInviteSchema = async (t: StaffErrors) =>
  (await forms()).createStaffInviteFormSchema(t);

export const loadStaffEditSchema = async (t: StaffErrors) =>
  (await forms()).createStaffEditFormSchema(t);

export const loadAcceptInviteSchema = async (t: StaffErrors) =>
  (await forms()).createAcceptInviteFormSchema(t);
