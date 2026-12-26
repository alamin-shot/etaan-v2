import { ok, refuse } from "./answer.mjs";
import { find, orders } from "./orders.mjs";

const now = () => new Date().toISOString();
const BEFORE = {
  confirmed: ["placed"],
  packed: ["confirmed"],
  shipped: ["packed", "delivery_failed"],
};

function move(order, delivery, courier) {
  order.status = { ...order.status, delivery };
  order.timeline = [...order.timeline, { status: delivery, at: now() }];
  if (courier) order.courier = courier;
  order.version += 1;
}

const exported = (o) => ({
  number: o.number,
  placedAt: o.placedAt,
  source: o.source,
  delivery: o.status.delivery,
  money: o.status.money,
  name: o.address.name,
  phone: o.address.phone,
  district: o.address.districtCode,
  area: o.address.area,
  street: o.address.street,
  note: o.address.note,
  items: o.lines.map((l) => `${l.qty} × ${l.product.name}`).join("; "),
  subtotal: o.pricing.subtotal,
  discount: o.pricing.discount?.amount ?? { amount: 0, currency: "BDT" },
  deliveryFee: o.pricing.delivery,
  total: o.pricing.total,
  toCollect: o.pricing.total,
  courier: o.courier?.name ?? null,
  trackingNumber: o.courier?.trackingNumber ?? null,
});

// Calls, several orders at once, and the CSV file.
export const ORDER_FOLLOW_UP = {
  "GET /orders/export": () => ok({ items: orders.map(exported) }),
  "POST /orders/:id/calls": ({ params, body, staff }) => {
    const order = find(params.id);
    const id = `call-${order.calls.length + 1}`;
    order.calls.unshift({ id, at: now(), author: staff.name, ...body });
    if (body.result === "confirmed" && order.status.delivery === "placed")
      move(order, "confirmed");
    return ok(order);
  },
  "POST /orders/bulk": ({ body: { to, ids, parcels, courier } }) => {
    const done = [];
    const failed = [];
    for (const { id, trackingNumber } of parcels ?? ids.map((id) => ({ id }))) {
      const order = find(id);
      if (!order) return refuse(404, "NOT_FOUND");
      if (!BEFORE[to].includes(order.status.delivery)) {
        failed.push({ id, number: order.number, code: "INVALID_TRANSITION" });
        continue;
      }
      move(order, to, courier && { courier, trackingNumber, url: null });
      done.push(id);
    }
    return ok({ done, failed });
  },
};
