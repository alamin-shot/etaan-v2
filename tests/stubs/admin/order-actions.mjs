import { ok, refuse, save } from "./answer.mjs";
import { find } from "./orders.mjs";

const now = () => new Date().toISOString();

// What staff do with one order, for the preview.
export const ORDER_ACTIONS = {
  "POST /orders/:id/status": ({ params, body }) => {
    const { to, version, courier, reason = null } = body;
    const order = find(params.id);
    const money = to === "delivered" ? "collected" : order.status.money;
    return (
      save(order, {
        version,
        status: {
          delivery: to,
          money: to === "cancelled" ? "nothing_due" : money,
        },
        timeline: [...order.timeline, { status: to, at: now() }],
        courier: courier ?? order.courier,
        cancelReason: reason,
      }) ?? ok(order)
    );
  },
  "POST /orders/:id/notes": ({ params, body, staff }) => {
    const order = find(params.id);
    const id = `note-${order.notes.length + 1}`;
    order.notes.unshift({
      id,
      at: now(),
      author: staff.name,
      mine: true,
      ...body,
    });
    return ok(order);
  },
  "PATCH /orders/:id/contact": ({ params, body: { version, ...body } }) => {
    const order = find(params.id);
    const address = { ...order.address, ...(body.address ?? body) };
    return save(order, { version, address }) ?? ok(order);
  },
  "POST /orders/settle": ({ body }) => {
    const updated = body.ids.filter(
      (id) => find(id)?.status.money === "collected",
    );
    for (const id of updated) find(id).status.money = "settled";
    return updated.length ? ok({ updated }) : refuse(409, "INVALID_TRANSITION");
  },
};
