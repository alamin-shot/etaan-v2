import { ok } from "./answer.mjs";
import { checked } from "./order-check.mjs";
import { orders } from "./orders.mjs";
import { endCheckout } from "./unfinished.mjs";

const now = () => new Date().toISOString();
const step = (status, at = now()) => ({ status, at });

// An order staff write (BACKEND-ADMIN §13).
export const ORDER_CREATE = {
  "POST /orders": ({ body, staff }) => {
    const { refused, lines, pricing } = checked(body, staff);
    if (refused) return refused;
    const [sample] = orders;
    const id = `ord_staff_${orders.length}`;
    const order = {
      ...structuredClone(sample),
      id,
      number: `ET-3000000${orders.length % 10}`,
      placedAt: now(),
      status: {
        delivery: body.confirmed ? "confirmed" : "placed",
        money: "due",
      },
      timeline: [
        step("placed"),
        ...(body.confirmed ? [step("confirmed")] : []),
      ],
      courier: null,
      lines,
      pricing,
      address: body.address,
      customer: { id: "cus_rafi", refused: 0, blocked: false },
      source: body.source,
      discountReason: body.discount?.reason ?? null,
      notes: body.note
        ? [{ id: "note-1", at: now(), author: staff.name, text: body.note }]
        : [],
      calls: [],
      tags: [],
      assignee: null,
      version: 1,
    };
    if (body.checkoutId) endCheckout(body.checkoutId, staff.name);
    orders.unshift(order);
    return ok(order);
  },
};
