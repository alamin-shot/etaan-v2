import { settings } from "./accounts.mjs";
import { ok, refuse, taka } from "./answer.mjs";
import { find } from "./orders.mjs";

const money = (amount) => ({ ...taka(0), amount });
const sum = (list) => list.reduce((all, one) => all + one, 0);
const signed = ({ direction, amount }) =>
  direction === "in" ? amount.amount : -amount.amount;
export const paidOf = ({ payments = [] }) => sum(payments.map(signed));

/** What the customer still pays: nothing once the cash was collected or the order ended. */
export const openOf = (order) =>
  ["due", "prepaid"].includes(order.status.money)
    ? order.pricing.total.amount - paidOf(order)
    : 0;

// Adds the billing part to every answer that is a whole order (BACKEND-ADMIN §14).
export function withBilling(answer) {
  const order = answer.body?.data;
  if (!order?.timeline || !order.pricing) return answer;
  const { bin, vatPercent } = settings.invoice;
  const total = order.pricing.total.amount;
  const vat = Math.round((total * vatPercent) / (100 + vatPercent) / 100) * 100;
  const open = ["placed", "cancelled"].includes(order.status.delivery);
  const toCollect = money(openOf(order));
  return ok({
    ...order,
    toCollect,
    billing: {
      invoiceNumber: open ? null : `INV-2026-${order.number.slice(-5)}`,
      bin: bin || null,
      paid: money(paidOf(order)),
      toCollect,
      vat: vatPercent ? { percent: vatPercent, amount: money(vat) } : null,
      payments: order.payments ?? [],
    },
  });
}

function book(order, payment, staff) {
  order.payments ??= [];
  order.payments.unshift({
    id: `pay-${order.id}-${order.payments.length + 1}`,
    at: new Date().toISOString(),
    by: staff.name,
    reversalOf: null,
    ...payment,
  });
  const paid = openOf(order) === 0;
  order.status = { ...order.status, money: paid ? "prepaid" : "due" };
  order.version += 1;
  return ok(order);
}

export const ORDER_BILLING = {
  "POST /orders/:id/payments": ({ params, body, staff }) => {
    const { version, amount, ...payment } = body;
    const order = find(params.id);
    if (version !== order.version) return refuse(409, "VERSION_CONFLICT");
    if (amount > openOf(order)) return refuse(422, "TOO_MUCH");
    const entry = { ...payment, amount: money(amount), direction: "in" };
    return book(order, entry, staff);
  },
  "POST /orders/:id/payments/:paymentId/reverse": ({ params, body, staff }) => {
    const order = find(params.id);
    const { id, amount, method } = order.payments.find(
      (one) => one.id === params.paymentId,
    );
    if (order.payments.some(({ reversalOf }) => reversalOf === id))
      return refuse(409, "ALREADY_REVERSED");
    return book(
      order,
      {
        method,
        amount,
        direction: "out",
        reference: null,
        note: body.reason,
        reversalOf: id,
      },
      staff,
    );
  },
};
