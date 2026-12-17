import { clientRequest } from "@/lib/http/client-request";
import {
  otpSendResponseSchema,
  otpVerifyResponseSchema,
} from "@/validations/api/auth/otp-schemas";
import type { OtpTarget } from "@/types/api/auth";

// Browser: POST /api/auth/otp/send → { resendAfter } (seconds). SMS or email (D-240).
export function sendOtp(target: OtpTarget) {
  return clientRequest(
    {
      method: "POST",
      url: "/auth/otp/send",
      data: { ...target, purpose: "login" },
    },
    otpSendResponseSchema,
  );
}

// Browser: POST /api/auth/otp/verify → { user, isNew } + cookies (a new account when unknown).
export function verifyOtp(target: OtpTarget, code: string, remember: boolean) {
  return clientRequest(
    {
      method: "POST",
      url: "/auth/otp/verify",
      data: { ...target, code, remember },
    },
    otpVerifyResponseSchema,
  );
}
