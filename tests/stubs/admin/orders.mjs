import { line, order } from "./order-sample.mjs";

export const orders = ["1", "2", "3"].map((n) =>
  order(`ord_${n}`, `ET-1000000${n}`, [
    line(`${n}a`, "Linen shirt", 1500),
    line(`${n}b`, "Sale polo", 1200),
  ]),
);
// Confirmed, nothing paid yet.
orders.push({
  ...structuredClone(orders[0]),
  id: "ord_4",
  number: "ET-10000004",
  status: { delivery: "confirmed", money: "due" },
  timeline: orders[0].timeline.slice(0, 1),
});
// Two new ones, for the steps staff take with several orders at once.
for (const n of ["6", "7"])
  orders.push({
    ...structuredClone(orders[3]),
    id: `ord_${n}`,
    number: `ET-1000000${n}`,
    status: { delivery: "placed", money: "due" },
  });
// On its way for a long time.
orders.push({
  ...structuredClone(orders[3]),
  id: "ord_5",
  number: "ET-10000005",
  status: { delivery: "shipped", money: "due" },
  timeline: [
    orders[0].timeline[0],
    { status: "shipped", at: "2026-12-19T12:00:00+06:00" },
  ],
  courier: {
    courier: "pathao",
    name: "Pathao",
    trackingNumber: "PTH0005",
    url: null,
  },
});
export const find = (id) => orders.find((one) => one.id === id);

export const orderRow = ({ id, number, placedAt, status, address, ...o }) => ({
  id,
  number,
  placedAt,
  status,
  customer: { name: address.name, phone: address.phone },
  itemCount: o.lines.length,
  total: o.pricing.total,
  source: o.source,
  tags: o.tags,
  assignee: o.assignee,
  courier: o.courier?.name ?? null,
  district: address.districtCode,
});
