import type { AppError } from "@/types/api/result";
import type { AuthMessages } from "@/types/forms/auth";

// The general message under an auth form for errors no field owns (plan 14 §13 "Shared messages").
export function authErrorText(error: AppError, t: AuthMessages): string {
  return error.code === "RATE_LIMITED" ? t.tooManyTries : t.failed;
}

// Contract field errors (API-CONTRACTS "Password policy") → the field's message, if known.
export function passwordErrorText(error: AppError, t: AuthMessages) {
  const codes = error.fieldErrors?.password ?? [];
  return codes.includes("PASSWORD_TOO_COMMON") ? t.passwordCommon : null;
}
