import { ok, save } from "./answer.mjs";
import { find, orders } from "./orders.mjs";
import { checked, STOCK } from "./order-check.mjs";
import { price } from "./order-pricing.mjs";

const STAFF = [
  { id: "staff-owner", name: "Test Owner" },
  { id: "staff-support", name: "Test Support" },
];

// Orders staff write and follow up (BACKEND-ADMIN §13).
export const ORDER_DESK = {
  "POST /orders/quote": ({ body }) => {
    // A change of an order keeps its own address.
    const { address } = find(body.orderId) ?? {};
    const { lines, pricing } = price({
      ...body,
      districtCode: address?.districtCode ?? body.districtCode,
    });
    const shown = ({ skuId, unitPrice, lineTotal }) => ({
      skuId,
      unitPrice,
      lineTotal,
      available: STOCK,
    });
    return ok({ lines: lines.map(shown), pricing });
  },
  "POST /orders/customer": ({ body }) => {
    const known = orders.filter(({ address }) => address.phone === body.phone);
    const [last] = known;
    return ok({
      customer: last
        ? {
            ...last.customer,
            name: last.address.name,
            orders: known.length,
            address: last.address,
          }
        : null,
    });
  },
  "PUT /orders/:id/lines": ({ params, body, staff }) => {
    const order = find(params.id);
    const { refused, lines, pricing } = checked(
      { ...body, address: order.address },
      staff,
    );
    if (refused) return refused;
    const discountReason = body.discount?.reason ?? null;
    const { version } = body;
    return (
      save(order, { version, lines, pricing, discountReason }) ?? ok(order)
    );
  },
  "GET /orders/assignees": () => ok({ items: STAFF }),
  "PATCH /orders/:id/labels": ({ params, body: { assigneeId, ...body } }) => {
    const order = find(params.id);
    const assignee = STAFF.find(({ id }) => id === assigneeId) ?? null;
    return save(order, { ...body, assignee }) ?? ok(order);
  },
};
