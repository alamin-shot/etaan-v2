import { settings } from "./accounts.mjs";
import { ok, page, save, taka } from "./answer.mjs";
import { openOf, withBilling } from "./order-billing.mjs";
import { orders } from "./orders.mjs";
import { waiting } from "./payouts.mjs";

const money = (amount) => ({ ...taka(0), amount });
const total = (list, of) => list.reduce((sum, one) => sum + of(one), 0);
const priceOf = ({ pricing }) => pricing.total.amount;
const ref = ({ id, number }) => ({ id, number });

const payments = ({ q = "", method, direction }) =>
  orders
    .flatMap((order) =>
      (order.payments ?? []).map((one) => ({ ...one, order: ref(order) })),
    )
    .filter(
      (one) =>
        (!method || one.method === method) &&
        (!direction || one.direction === direction) &&
        `${one.order.number} ${one.reference}`.includes(q),
    );

const invoiceOf = (order) => {
  const { billing } = withBilling(ok(order)).body.data;
  return {
    number: billing.invoiceNumber,
    issuedAt: order.placedAt,
    order: ref(order),
    customer: order.address.name,
    total: order.pricing.total,
    vat: billing.vat?.amount ?? null,
  };
};

// Money at a glance, payments and invoices (BACKEND-ADMIN §14).
export const BILLING = {
  "GET /billing/summary": () => {
    const held = waiting();
    const all = payments({ direction: "in" });
    const courier = {
      courier: "pathao",
      name: "Pathao",
      parcels: held.length,
      amount: money(total(held, priceOf)),
      oldestAt: "2026-12-21T12:00:00+06:00",
    };
    return ok({
      toCollect: money(total(orders, openOf)),
      withCouriers: courier.amount,
      advances: money(total(all, ({ amount }) => amount.amount)),
      refundsDue: taka(0),
      couriers: held.length ? [courier] : [],
    });
  },
  "GET /payments": ({ query }) => ok(page(payments(query), query.page)),
  "GET /payments/export": ({ query }) => ok({ items: payments(query) }),
  "GET /invoices": ({ query: { q = "", page: number } }) =>
    ok(
      page(
        orders
          .map(invoiceOf)
          .filter((one) => one.number)
          .filter((one) => `${one.number} ${one.order.number}`.includes(q)),
        number,
      ),
    ),
  "PATCH /settings/invoice": ({ body }) =>
    save(settings.invoice, body) ?? ok(settings),
};
