import type { AppError } from "@/types/api/result";
import type { AuthMessages } from "@/types/forms/auth";

// The general message under an auth form for errors no field owns (plan 14 §13 "Shared messages").
// OTP_UNAVAILABLE = a site-wide sending cap is used up (D-241).
export function authErrorText(error: AppError, t: AuthMessages): string {
  if (error.code === "OTP_UNAVAILABLE") return t.sendBlocked;
  return error.code === "RATE_LIMITED" ? t.tooManyTries : t.failed;
}
