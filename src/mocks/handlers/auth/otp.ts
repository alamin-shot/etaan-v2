import {
  checkOtp,
  issueOtp,
  OTP_RESEND_AFTER_S,
} from "@/mocks/helpers/otp-codes";
import { deliver } from "@/mocks/helpers/mailbox";
import { hasPending } from "@/mocks/helpers/pending-registration";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  finishPhoneLogin,
  finishPhoneSignUp,
} from "@/mocks/handlers/auth/otp-finish";
import {
  otpSendRequestSchema,
  otpVerifyRequestSchema,
} from "@/validations/api/auth/otp-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/otp/send → { resendAfter }. Every number gets the same answer; a sign-up code is only
// really sent while that sign-up is waiting (D-237). COD/account codes arrive in M8/M9.
export const sendOtp: MockHandler = async (
  request,
  { store, settings, now },
) => {
  const input = validateInput(otpSendRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { phone, purpose } = input.value;
  const sends =
    purpose === "login" ||
    (purpose === "register" && (await hasPending(store, phone)));
  if (sends) {
    const code = await issueOtp(store, purpose, phone, settings.otpCode);
    await deliver(
      store,
      request,
      { type: "sign-in-code", to: phone, link: null, code },
      now,
    );
  }
  return ok({ resendAfter: OTP_RESEND_AFTER_S });
};

// POST /auth/otp/verify: wrong code → 422 OTP_INCORRECT; 5 wrong or none → OTP_INVALIDATED.
export const verifyOtp: MockHandler = async (request, context) => {
  const input = validateInput(otpVerifyRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { phone, code, purpose, remember } = input.value;
  if (purpose !== "login" && purpose !== "register") {
    return fail(422, "VALIDATION_FAILED", "Invalid request.", {
      purpose: ["INVALID"],
    });
  }
  const check = await checkOtp(context.store, purpose, phone, code);
  if (check === "incorrect") {
    return fail(422, "OTP_INCORRECT", "The code is not correct.");
  }
  if (check === "invalidated") {
    return fail(422, "OTP_INVALIDATED", "Ask for a new code.");
  }
  return purpose === "login"
    ? finishPhoneLogin(context, phone, remember)
    : finishPhoneSignUp(request, context, phone);
};
