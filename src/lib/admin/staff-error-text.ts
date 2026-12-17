import type { AppError } from "@/types/api/result";
import type { StaffCodeText, StaffLoginText } from "@/types/forms/admin";

// One message for a wrong email OR password (no enumeration, D-251).
export function staffLoginErrorText(error: AppError, t: StaffLoginText) {
  if (error.code === "INVALID_CREDENTIALS") return t.loginFailed;
  return error.status === 429 ? t.tooManyTries : t.failed;
}

// The 2FA step; `ended` = this sign-in is over and must start again (D-250 Q6).
export function staffCodeErrorText(
  error: AppError,
  t: StaffCodeText,
  failed: string,
) {
  if (error.code === "CODE_WRONG") return { text: t.codeWrong, ended: false };
  if (error.code === "CODE_TOO_MANY")
    return { text: t.codeTooMany, ended: true };
  if (error.code === "CHALLENGE_EXPIRED")
    return { text: t.challengeExpired, ended: true };
  return { text: failed, ended: false };
}
