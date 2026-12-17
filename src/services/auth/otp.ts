import { z } from "zod";

import { clientRequest } from "@/lib/http/client-request";
import { otpSendResponseSchema } from "@/validations/api/auth/otp-schemas";
import { userResponseSchema } from "@/validations/api/auth/user-schema";
import type { BrowserOtpPurpose } from "@/types/api/auth";

// Browser: POST /api/auth/otp/send → { resendAfter } (seconds).
export function sendOtp(phone: string, purpose: BrowserOtpPurpose) {
  return clientRequest(
    { method: "POST", url: "/auth/otp/send", data: { phone, purpose } },
    otpSendResponseSchema,
  );
}

// Browser: POST /api/auth/otp/verify for a phone sign-in → { user } + cookies.
export function verifyLoginOtp(phone: string, code: string, remember: boolean) {
  return clientRequest(
    {
      method: "POST",
      url: "/auth/otp/verify",
      data: { phone, code, purpose: "login", remember },
    },
    userResponseSchema,
  );
}

// Browser: POST /api/auth/otp/verify to finish a phone sign-up → 204, nobody signed in (D-237).
export function verifyRegisterOtp(phone: string, code: string) {
  return clientRequest(
    {
      method: "POST",
      url: "/auth/otp/verify",
      data: { phone, code, purpose: "register" },
    },
    z.undefined(),
  );
}
