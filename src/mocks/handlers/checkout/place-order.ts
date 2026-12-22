import { ORDER_RULES } from "@/config/business/orders";
import { IDEMPOTENCY_HEADER } from "@/constants/checkout/checkout";
import { findSku } from "@/mocks/handlers/cart/find-sku";
import {
  breakdownOf,
  codAllowed,
} from "@/mocks/handlers/checkout/build-session";
import { checkoutAccess } from "@/mocks/handlers/checkout/checkout-access";
import { saveCheckout } from "@/mocks/handlers/checkout/checkout-store";
import { releaseHold, takeHold } from "@/mocks/handlers/checkout/holds";
import { phoneConfirmed } from "@/mocks/handlers/checkout/phone-confirmed";
import { createOrder } from "@/mocks/handlers/orders/create-order";
import { reachedDailyLimit } from "@/mocks/handlers/orders/daily-limit";
import { createQueue } from "@/mocks/helpers/create-queue";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockCheckoutCall } from "@/types/mocks/checkout";
import type { MockHandler } from "@/types/mocks/handler";

const inTurn = createQueue();

async function limitReached({ record, context }: MockCheckoutCall) {
  const { codOrdersPerPhonePerDay, ordersPerAccountPerDay } = ORDER_RULES;
  const reached = (identity: string | null | undefined, max: number) =>
    identity
      ? reachedDailyLimit(context.store, identity, max, context.now)
      : false;
  return (
    (await reached(record.address?.phone, codOrdersPerPhonePerDay)) ||
    (await reached(record.userId, ordersPerAccountPerDay))
  );
}

// Prices now; the agreed one where the item is gone (the hold check reports that).
const pricesNow = ({ record, products, context }: MockCheckoutCall) =>
  record.lines.map((line) => ({
    ...line,
    price: findSku(products, line.skuId, context.now)?.price ?? line.price,
  }));

// POST /checkout/{id}/place-order. One at a time, and one checkout makes one order: a second call,
// with the same key or not, gets the order that already exists (§18.8).
export const placeOrder: MockHandler = (request, context) =>
  inTurn(async () => {
    const access = await checkoutAccess(request, context);
    if (!access.ok) return access.response;
    const { call } = access;
    const { record } = call;
    if (record.orderId) return ok({ orderId: record.orderId });
    if (!request.headers?.[IDEMPOTENCY_HEADER]) {
      return fail(422, "VALIDATION_FAILED", "The key is missing.");
    }
    if (!record.address || !record.paymentMethod) {
      return fail(409, "CHECKOUT_INCOMPLETE", "Finish the earlier steps.");
    }
    if (!phoneConfirmed(call)) {
      return fail(409, "COD_OTP_REQUIRED", "Confirm the phone number first.");
    }
    if (await limitReached(call)) {
      return fail(429, "ORDER_LIMIT", "Too many orders today.");
    }
    const lapsed = record.heldUntil <= context.now.getTime();
    const held = await takeHold(call);
    if (!held) {
      const code = lapsed ? "RESERVATION_EXPIRED" : "OUT_OF_STOCK";
      return fail(409, code, "Some items are gone.");
    }
    const lines = pricesNow(call);
    const priced = { ...call, record: { ...held, lines } };
    if (lines.some((line, i) => line.price !== record.lines[i]?.price)) {
      await saveCheckout(context.store, priced.record);
      return fail(409, "PRICE_CHANGED", "Prices changed.");
    }
    if (!codAllowed(breakdownOf(priced).total)) {
      return fail(409, "COD_LIMIT", "Too much for cash on delivery.");
    }
    const order = await createOrder(priced);
    if (!order) return fail(409, "CHECKOUT_INCOMPLETE", "Not finished.");
    await saveCheckout(context.store, { ...held, orderId: order.id });
    await releaseHold(context.store, record.id, context.now);
    return ok({ orderId: order.id });
  });
