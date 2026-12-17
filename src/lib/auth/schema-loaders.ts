import type { AuthMessages } from "@/types/forms/auth";

// Module-level loaders for the auth form schemas: imported on the first check (§3.1).
const forms = () => import("@/validations/auth/login-form-schemas");

export const loadContactSchema = async (t: AuthMessages) =>
  (await forms()).createContactSchema(t);
export const loadCodeSchema = async (t: AuthMessages) =>
  (await forms()).createCodeSchema(t);
export const loadNameSchema = async (t: AuthMessages) =>
  (await import("@/validations/account/name-form-schema")).createNameFormSchema(
    t,
  );
