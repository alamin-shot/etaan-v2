import { ORDER_RULES } from "@/config/business/orders";
import { describeSku, money } from "@/mocks/handlers/cart/cart-line";
import { findAnySku } from "@/mocks/handlers/cart/find-sku";
import { deliveryTerms } from "@/mocks/handlers/checkout/delivery-terms";
import { phoneConfirmed } from "@/mocks/handlers/checkout/phone-confirmed";
import { toPublicUser } from "@/mocks/helpers/users";
import { computeBreakdown } from "@/lib/pricing/compute-breakdown";
import { lineTotal } from "@/lib/pricing/compute-subtotal";
import type { CheckoutSession, CheckoutStep } from "@/types/api/checkout";
import type { MockCheckoutCall } from "@/types/mocks/checkout";

// The money of a checkout, from its agreed prices and the address's zone.
export function breakdownOf({ record }: MockCheckoutCall) {
  const terms = record.address && deliveryTerms(record.address.districtCode);
  return computeBreakdown(record.lines, terms ? terms.rule : null);
}

export const codAllowed = (total: number) => total <= ORDER_RULES.codMaxAmount;

export const orderLines = ({ record, products, context }: MockCheckoutCall) =>
  record.lines.flatMap((line) => {
    const sku = findAnySku(products, line.skuId, context.now);
    if (!sku) return [];
    return [
      {
        skuId: line.skuId,
        ...describeSku(sku),
        qty: line.qty,
        unitPrice: money(line.price),
        lineTotal: money(lineTotal(line)),
      },
    ];
  });

export const deliveryOf = ({ record }: MockCheckoutCall) =>
  record.address && deliveryTerms(record.address.districtCode).delivery;

function stepOf(call: MockCheckoutCall, total: number): CheckoutStep {
  const { address, paymentMethod } = call.record;
  if (!address) return "address";
  const paid = paymentMethod && codAllowed(total) && phoneConfirmed(call);
  return paid ? "review" : "payment";
}

// The saved checkout → the CheckoutSession contract.
export function buildSession(call: MockCheckoutCall): CheckoutSession {
  const { record, owner } = call;
  const { subtotal, delivery, total } = breakdownOf(call);
  const user = owner.user && toPublicUser(owner.user);
  return {
    id: record.id,
    status: record.orderId ? "placed" : "open",
    orderId: record.orderId,
    step: stepOf(call, total),
    heldUntil: new Date(record.heldUntil).toISOString(),
    lines: orderLines(call),
    address: record.address,
    customer: user && { name: user.name, phone: user.phone, email: user.email },
    delivery: deliveryOf(call),
    pricing: {
      subtotal: money(subtotal),
      delivery: delivery === null ? null : money(delivery),
      total: money(total),
    },
    paymentMethods: [{ id: "cod", available: codAllowed(total) }],
    paymentMethod: record.paymentMethod,
    codMaxAmount: money(ORDER_RULES.codMaxAmount),
  };
}
