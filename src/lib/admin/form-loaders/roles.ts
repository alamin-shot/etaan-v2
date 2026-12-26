import type { RolesText } from "@/types/admin/roles";

const schemas = () => import("@/validations/admin/role-form-schemas");

export const loadRoleNewSchema = async (t: RolesText["errors"]) =>
  (await schemas()).createRoleNewSchema(t);

export const loadRoleFormSchema = async (t: RolesText["errors"]) =>
  (await schemas()).createRoleFormSchema(t);
