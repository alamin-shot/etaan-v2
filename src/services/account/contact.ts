import { clientRequest } from "@/lib/http/client-request";
import { otpSendResponseSchema } from "@/validations/api/auth/otp-schemas";
import { userResponseSchema } from "@/validations/api/auth/user-schema";
import type { OtpTarget } from "@/types/api/auth";

// Browser: POST /api/account/contact/send → { resendAfter } (a code to the new phone or email).
export function sendContactCode(target: OtpTarget) {
  return clientRequest(
    { method: "POST", url: "/account/contact/send", data: target },
    otpSendResponseSchema,
  );
}

// Browser: POST /api/account/contact/verify → { user } with the phone or email added.
export function verifyContactCode(target: OtpTarget, code: string) {
  return clientRequest(
    {
      method: "POST",
      url: "/account/contact/verify",
      data: { ...target, code },
    },
    userResponseSchema,
  );
}
