import { buildSession } from "@/mocks/handlers/checkout/build-session";
import { checkoutAccess } from "@/mocks/handlers/checkout/checkout-access";
import { saveCheckout } from "@/mocks/handlers/checkout/checkout-store";
import { deliver } from "@/mocks/helpers/mailbox";
import {
  checkOtp,
  issueOtp,
  OTP_RESEND_AFTER_S,
} from "@/mocks/helpers/otp-codes";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { phoneCodeSchema } from "@/validations/api/checkout/checkout-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const incomplete = () =>
  fail(409, "CHECKOUT_INCOMPLETE", "The address is missing.");

// POST /checkout/{id}/phone-code → { resendAfter }: an SMS code to the phone of the saved address.
// The number comes from the saved address, never from this call.
export const sendPhoneCode: MockHandler = async (request, context) => {
  const access = await checkoutAccess(request, context);
  if (!access.ok) return access.response;
  const phone = access.call.record.address?.phone;
  if (!phone) return incomplete();
  const { store, settings, now } = context;
  const code = await issueOtp(store, "cod", phone, settings.otpCode);
  await deliver(store, request, { type: "order-code", to: phone, code }, now);
  return ok({ resendAfter: OTP_RESEND_AFTER_S });
};

// POST /checkout/{id}/phone-code/verify { code }: confirms the phone for this checkout only.
export const verifyPhoneCode: MockHandler = async (request, context) => {
  const access = await checkoutAccess(request, context);
  if (!access.ok) return access.response;
  const { call } = access;
  const phone = call.record.address?.phone;
  if (!phone) return incomplete();
  const input = validateInput(phoneCodeSchema, request.body);
  if (!input.ok) return input.response;
  const check = await checkOtp(context.store, "cod", phone, input.value.code);
  if (check === "incorrect") {
    return fail(422, "OTP_INCORRECT", "The code is not correct.");
  }
  if (check === "invalidated") {
    return fail(422, "OTP_INVALIDATED", "Ask for a new code.");
  }
  const record = { ...call.record, verifiedPhone: phone };
  await saveCheckout(context.store, record);
  return ok(buildSession({ ...call, record }));
};
