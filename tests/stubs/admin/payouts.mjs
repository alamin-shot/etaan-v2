import { ok, page, refuse, save, taka } from "./answer.mjs";
import { find, orders } from "./orders.mjs";

const money = (amount) => ({ ...taka(0), amount });
const FEE = 6000;
const payouts = [];
const courierOf = ({ courier }) => courier?.courier ?? "pathao";

const parcel = (order) => ({
  orderId: order.id,
  number: order.number,
  trackingNumber: order.courier?.trackingNumber ?? null,
  deliveredAt: order.timeline.at(-1).at,
  cash: order.pricing.total,
  fee: money(FEE),
});

/** Delivered, collected, not paid out yet. */
export const waiting = (courier) =>
  orders.filter(
    (one) =>
      one.status.money === "collected" &&
      (!courier || courierOf(one) === courier),
  );

const row = ({ parcels, ...payout }) => ({
  ...payout,
  parcels: parcels.length,
});

// What couriers paid (BACKEND-ADMIN §14).
export const PAYOUTS = {
  "GET /payouts": ({ query: { courier, status, page: number } }) =>
    ok(
      page(
        payouts
          .filter((one) => !courier || one.courier === courier)
          .filter((one) => !status || one.status === status)
          .map(row),
        number,
      ),
    ),
  "GET /payouts/open-parcels": ({ query }) =>
    ok({ items: waiting(query.courier).map(parcel) }),
  "GET /payouts/:id": ({ params }) => {
    const found = payouts.find(({ id }) => id === params.id);
    return found ? ok(found) : refuse(404, "NOT_FOUND");
  },
  "POST /payouts": ({ body: { orderIds, received, ...body } }) => {
    const paid = orderIds.map(find);
    if (paid.some(({ status }) => status.money !== "collected"))
      return refuse(409, "ALREADY_PAID");
    const parcels = paid.map(parcel);
    const expected = parcels.reduce(
      (sum, { cash, fee }) => sum + cash.amount - fee.amount,
      0,
    );
    const status = received < expected ? "short" : "over";
    const payout = {
      ...body,
      id: `payout-${payouts.length + 1}`,
      name: body.courier === "pathao" ? "Pathao" : body.courier,
      expected: money(expected),
      received: money(received),
      status: received === expected ? "matched" : status,
      explanation: null,
      parcels,
      version: 1,
    };
    payouts.unshift(payout);
    for (const order of paid)
      order.status = { ...order.status, money: "settled" };
    return ok(payout);
  },
  "POST /payouts/:id/explain": ({ params, body: { reason, version } }) => {
    const payout = payouts.find(({ id }) => id === params.id);
    const change = { version, explanation: reason, status: "explained" };
    return save(payout, change) ?? ok(payout);
  },
};
