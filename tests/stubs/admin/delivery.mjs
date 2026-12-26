import { ok, page, refuse, save, taka } from "./answer.mjs";
import { openOf } from "./order-billing.mjs";
import { orders } from "./orders.mjs";

const fees = (inside, outside) => ({
  inside_dhaka: inside * 100,
  outside_dhaka: outside * 100,
});
export const couriers = [
  ["pathao", "Pathao", "https://courier.test/pathao/{number}", true],
  ["steadfast", "Steadfast", "", true],
  ["redx", "RedX", "", false],
].map(([id, name, trackingLink, active]) => ({
  id,
  name,
  phone: "09610003030",
  trackingLink,
  fees: fees(60, 120),
  active,
  version: 1,
}));

const DAY = 86_400_000;
const parcelOf = ({ id, number, address, courier, status, timeline, ...o }) => {
  const shippedAt = timeline.findLast((one) => one.status === "shipped")?.at;
  const days = Math.floor((Date.now() - new Date(shippedAt)) / DAY);
  const late = days > 3 ? "late" : "on_the_way";
  const known = couriers.find(
    (one) => one.id === (courier?.courier ?? "pathao"),
  );
  const trackingNumber = courier?.trackingNumber ?? `PTH${number.slice(-4)}`;
  return {
    order: { id, number },
    customer: { name: address.name, phone: address.phone },
    courier: { id: known.id, name: known.name },
    trackingNumber,
    url: known.trackingLink.replace("{number}", trackingNumber) || null,
    state: status.delivery === "delivery_failed" ? "failed" : late,
    shippedAt,
    days,
    toCollect: { ...taka(0), amount: openOf({ ...o, status }) },
  };
};

// Couriers and parcels (BACKEND-ADMIN §15).
export const DELIVERY = {
  "GET /couriers": () => ok({ items: couriers }),
  "POST /couriers": ({ body }) => {
    if (couriers.some(({ name }) => name === body.name))
      return refuse(409, "NAME_TAKEN");
    const courier = { ...body, id: `courier-${couriers.length}`, version: 1 };
    couriers.push(courier);
    return ok(courier);
  },
  "PATCH /couriers/:id": ({ params, body }) => {
    const courier = couriers.find(({ id }) => id === params.id);
    return save(courier, body) ?? ok(courier);
  },
  "GET /parcels": ({ query: { q = "", courier, state, page: number } }) =>
    ok(
      page(
        orders
          .filter(({ status }) =>
            ["shipped", "delivery_failed"].includes(status.delivery),
          )
          .map(parcelOf)
          .filter(
            (one) =>
              (!courier || one.courier.id === courier) &&
              (!state || one.state === state) &&
              `${one.order.number} ${one.trackingNumber}`.includes(q),
          )
          .sort((a, b) => b.days - a.days),
        number,
      ),
    ),
};
