import { finishLogin } from "@/mocks/handlers/auth/otp-finish";
import { deliver } from "@/mocks/helpers/mailbox";
import { otpAddressOf as otpAddress } from "@/lib/auth/otp-address-of";
import {
  checkOtp,
  issueOtp,
  OTP_RESEND_AFTER_S,
} from "@/mocks/helpers/otp-codes";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  otpSendRequestSchema,
  otpVerifyRequestSchema,
} from "@/validations/api/auth/otp-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/otp/send → { resendAfter }, by SMS or email (D-240). Every address gets the same
// answer, known or not. COD/account codes arrive in M8/M9.
export const sendOtp: MockHandler = async (
  request,
  { store, settings, now },
) => {
  const input = validateInput(otpSendRequestSchema, request.body);
  if (!input.ok) return input.response;
  if (input.value.purpose === "login") {
    const address = otpAddress(input.value);
    const code = await issueOtp(store, "login", address, settings.otpCode);
    const message = { type: "sign-in-code" as const, to: address, code };
    await deliver(store, request, message, now);
  }
  return ok({ resendAfter: OTP_RESEND_AFTER_S });
};

// POST /auth/otp/verify: wrong code → 422 OTP_INCORRECT; 5 wrong or none → OTP_INVALIDATED;
// right code → signed in (a new account for an unknown address).
export const verifyOtp: MockHandler = async (request, context) => {
  const input = validateInput(otpVerifyRequestSchema, request.body);
  if (!input.ok) return input.response;
  const address = otpAddress(input.value);
  const check = await checkOtp(
    context.store,
    "login",
    address,
    input.value.code,
  );
  if (check === "incorrect") {
    return fail(422, "OTP_INCORRECT", "The code is not correct.");
  }
  if (check === "invalidated") {
    return fail(422, "OTP_INVALIDATED", "Ask for a new code.");
  }
  return finishLogin(
    context,
    input.value.channel,
    address,
    input.value.remember,
  );
};
