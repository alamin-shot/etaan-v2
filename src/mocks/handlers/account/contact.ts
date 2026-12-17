import { otpAddressOf } from "@/lib/auth/otp-address-of";
import { bearerUser } from "@/mocks/helpers/bearer-user";
import { contactOwner } from "@/mocks/helpers/contact-owner";
import { deliver } from "@/mocks/helpers/mailbox";
import {
  checkOtp,
  issueOtp,
  OTP_RESEND_AFTER_S,
} from "@/mocks/helpers/otp-codes";
import { fail, ok } from "@/mocks/helpers/respond";
import { saveUser, toPublicUser } from "@/mocks/helpers/users";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  contactSendSchema,
  contactVerifySchema,
} from "@/validations/api/account/contact-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const inUse = () =>
  fail(409, "CONTACT_IN_USE", "This contact cannot be added.");

// POST /account/contact/send → { resendAfter }: a code to the new phone or email (purpose
// "verify"); 409 CONTACT_IN_USE when any account already has it (D-241).
export const sendContactCode: MockHandler = async (request, context) => {
  const signedIn = await bearerUser(context.store, request);
  if (!signedIn.ok) return signedIn.response;
  const input = validateInput(contactSendSchema, request.body);
  if (!input.ok) return input.response;
  const address = otpAddressOf(input.value);
  if (await contactOwner(context.store, input.value)) return inUse();
  const { store, settings, now } = context;
  const code = await issueOtp(store, "verify", address, settings.otpCode);
  const message = { type: "sign-in-code" as const, to: address, code };
  await deliver(store, request, message, now);
  return ok({ resendAfter: OTP_RESEND_AFTER_S });
};

// POST /account/contact/verify → { user } with the phone or email added and verified.
export const verifyContactCode: MockHandler = async (request, { store }) => {
  const signedIn = await bearerUser(store, request);
  if (!signedIn.ok) return signedIn.response;
  const input = validateInput(contactVerifySchema, request.body);
  if (!input.ok) return input.response;
  const target = input.value;
  const check = await checkOtp(
    store,
    "verify",
    otpAddressOf(target),
    target.code,
  );
  if (check === "incorrect") {
    return fail(422, "OTP_INCORRECT", "The code is not correct.");
  }
  if (check === "invalidated") {
    return fail(422, "OTP_INVALIDATED", "Ask for a new code.");
  }
  if (await contactOwner(store, target)) return inUse();
  const user =
    target.channel === "sms"
      ? { ...signedIn.user, phone: target.phone, phoneVerified: true }
      : { ...signedIn.user, email: otpAddressOf(target), emailVerified: true };
  await saveUser(store, user);
  return ok({ user: toPublicUser(user) });
};
