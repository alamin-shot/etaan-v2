import { ok, page, refuse, save } from "./answer.mjs";
import { cases, open } from "./open-return.mjs";
import { orders } from "./orders.mjs";

const WEEK = 7 * 24 * 3_600_000;
const find = (id) => cases.find((one) => one.id === id);

const step = (change) => (call) => {
  const one = find(call.params.id);
  const { version, ...body } = call.body;
  return save(one, { ...change(one, body, call), version }) ?? ok(one);
};

// Returns and refunds (BACKEND-ADMIN §6).
export const RETURNS = {
  "GET /returns": ({ query: { q = "", status } }) =>
    ok(
      page(
        cases
          .filter(({ orderNumber }) => orderNumber.includes(q))
          .filter((one) => !status || one.status === status),
      ),
    ),
  "GET /returns/:id": ({ params }) =>
    find(params.id) ? ok(find(params.id)) : refuse(404, "NOT_FOUND"),
  "GET /orders/:id/returnable": ({ params }) => {
    const { lines } = orders.find(({ id }) => id === params.id);
    const used = cases
      .filter((c) => c.orderId === params.id && c.status !== "cancelled")
      .flatMap((c) => c.lines.map(({ lineId }) => lineId));
    return ok({
      until: new Date(Date.now() + WEEK).toISOString(),
      lines: lines.map(({ id, product }) => ({
        lineId: id,
        qty: used.includes(id) ? 0 : 1,
        exchangeOnly: product.name === "Sale polo",
      })),
    });
  },
  "POST /returns": ({ body }) => open(body),
  "POST /returns/:id/receive": step(({ lines }, body) => ({
    status: "received",
    lines: lines.map((line) => ({
      ...line,
      restocked: body.lines.some((l) => l.lineId === line.lineId && l.restock),
    })),
  })),
  "POST /returns/:id/cancel": step(() => ({ status: "cancelled" })),
  "POST /returns/:id/refund": step((_, { amount, ...body }, { staff }) => ({
    status: "refunding",
    refund: {
      ...body,
      amount: { amount, currency: "BDT" },
      status: "requested",
      requestedBy: staff.name,
      decidedBy: null,
      reference: null,
      paidAt: null,
    },
  })),
  "POST /returns/:id/refund/decision": step(({ refund }, body, { staff }) => ({
    status: body.approve ? "refunding" : "received",
    refund: {
      ...refund,
      status: body.approve ? "approved" : "rejected",
      decidedBy: staff.name,
    },
  })),
  "POST /returns/:id/refund/paid": step(({ refund }, { reference }) => ({
    status: "done",
    refund: {
      ...refund,
      status: "paid",
      reference,
      paidAt: new Date().toISOString(),
    },
  })),
};
