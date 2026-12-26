import { ok } from "./answer.mjs";
import { orders } from "./orders.mjs";

// Every case opened during the run.
export const cases = [];

// POST /returns: a new case for an order's items.
export function open({ orderId, kind, note, lines }) {
  const order = orders.find(({ id }) => id === orderId);
  const n = cases.length + 1;
  const items = lines.map(({ lineId, reason, qty, newSkuId }) => {
    const { product, colour, size, unitPrice } = order.lines.find(
      ({ id }) => id === lineId,
    );
    const item = { lineId, product, colour, size, qty, unitPrice, reason };
    return { ...item, restocked: null, ...(newSkuId && { newSkuId }) };
  });
  const amount = items.reduce((sum, i) => sum + i.unitPrice.amount * i.qty, 0);
  cases.unshift({
    id: `ret_${n}`,
    number: `RT-2000000${n}`,
    orderId,
    orderNumber: order.number,
    kind,
    status: "open",
    createdAt: new Date().toISOString(),
    customer: { name: order.address.name, phone: order.address.phone },
    itemCount: items.length,
    version: 1,
    note,
    lines: items,
    refundable: { amount, currency: "BDT" },
    refund: null,
    exchangeOrderId: null,
  });
  return ok(cases[0]);
}
