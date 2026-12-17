import type { AuthMessages } from "@/types/forms/auth";

// Module-level loaders for the auth form schemas: each is imported on the first check (§3.1).
const forms = () => import("@/validations/auth/login-form-schemas");

export const loadPhoneSchema = async (t: AuthMessages) =>
  (await forms()).createPhoneSchema(t);
export const loadCodeSchema = async (t: AuthMessages) =>
  (await forms()).createCodeSchema(t);
export const loadEmailLoginSchema = async (t: AuthMessages) =>
  (await forms()).createEmailLoginSchema(t);
export const loadEmailOnlySchema = async (t: AuthMessages) =>
  (await forms()).createEmailOnlySchema(t);
export const loadNewPasswordSchema = async (t: AuthMessages) =>
  (await forms()).createNewPasswordSchema(t);
export const loadRegisterSchema = async (t: AuthMessages) =>
  (
    await import("@/validations/auth/register-form-schema")
  ).createRegisterSchema(t);
