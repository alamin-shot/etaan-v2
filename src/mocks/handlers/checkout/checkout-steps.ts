import {
  breakdownOf,
  buildSession,
  codAllowed,
} from "@/mocks/handlers/checkout/build-session";
import { checkoutAccess } from "@/mocks/handlers/checkout/checkout-access";
import { saveCheckout } from "@/mocks/handlers/checkout/checkout-store";
import { takeHold } from "@/mocks/handlers/checkout/holds";
import { phoneConfirmed } from "@/mocks/handlers/checkout/phone-confirmed";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import { paymentMethodSchema } from "@/validations/api/checkout/checkout-schemas";
import type { MockCheckout, MockCheckoutCall } from "@/types/mocks/checkout";
import type { MockHandler } from "@/types/mocks/handler";

export const alreadyPlaced = () =>
  fail(409, "ALREADY_PLACED", "This order is already placed.");

// Saves a finished screen and starts the hold again (D-282 Q3).
async function finishScreen(
  call: MockCheckoutCall,
  change: Partial<MockCheckout>,
) {
  const next = { ...call, record: { ...call.record, ...change } };
  const held = await takeHold(next);
  if (!held) {
    return fail(409, "RESERVATION_EXPIRED", "Some items are gone.");
  }
  await saveCheckout(call.context.store, held);
  return ok(buildSession({ ...next, record: held }));
}

// GET /checkout/{id}: reading never holds anything again, so an idle tab cannot block stock.
export const getCheckout: MockHandler = async (request, context) => {
  const access = await checkoutAccess(request, context);
  return access.ok ? ok(buildSession(access.call)) : access.response;
};

// PUT /checkout/{id}/address
export const setCheckoutAddress: MockHandler = async (request, context) => {
  const access = await checkoutAccess(request, context);
  if (!access.ok) return access.response;
  if (access.call.record.orderId) return alreadyPlaced();
  const input = validateInput(addressSchema, request.body);
  if (!input.ok) return input.response;
  return finishScreen(access.call, { address: input.value });
};

// PUT /checkout/{id}/payment-method: cash on delivery up to ৳20,000 and with a confirmed phone.
export const setPaymentMethod: MockHandler = async (request, context) => {
  const access = await checkoutAccess(request, context);
  if (!access.ok) return access.response;
  const { call } = access;
  if (call.record.orderId) return alreadyPlaced();
  const input = validateInput(paymentMethodSchema, request.body);
  if (!input.ok) return input.response;
  if (!call.record.address) {
    return fail(409, "CHECKOUT_INCOMPLETE", "The address is missing.");
  }
  if (!codAllowed(breakdownOf(call).total)) {
    return fail(409, "COD_LIMIT", "Too much for cash on delivery.");
  }
  if (!phoneConfirmed(call)) {
    return fail(409, "COD_OTP_REQUIRED", "Confirm the phone number first.");
  }
  return finishScreen(call, { paymentMethod: input.value.method });
};
