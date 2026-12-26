import { ok, page, refuse, save, taka } from "./answer.mjs";
import { changeStock, setCost, skuOf } from "./stock-tools.mjs";
import { bought, suppliers } from "./suppliers.mjs";

export const purchases = [];
bought.of = (id) => purchases.filter(({ supplier }) => supplier.id === id);
const find = (id) => purchases.find((one) => one.id === id);

const filled = ({ supplierId, lines, extraCost, ...body }) => ({
  ...body,
  extraCost,
  supplier: {
    id: supplierId,
    name: suppliers.find(({ id }) => id === supplierId).name,
  },
  lines: lines.map((line) => ({ ...skuOf(line.skuId).item, ...line })),
  pieces: lines.reduce((sum, { qty }) => sum + qty, 0),
  total: {
    ...taka(0),
    amount: lines.reduce((sum, { qty, cost }) => sum + qty * cost, extraCost),
  },
});

function create(body) {
  const count = purchases.length + 1;
  const purchase = {
    ...filled(body),
    id: `purchase-${count}`,
    number: `PO-2026-0000${count}`,
    status: "draft",
    received: null,
    version: 1,
  };
  purchases.unshift(purchase);
  return purchase;
}
const open = (params, answer) =>
  find(params.id).status === "draft"
    ? answer(find(params.id))
    : refuse(409, "PURCHASE_CLOSED");

// Purchases (BACKEND-ADMIN §16).
export const PURCHASES = {
  "GET /purchases": ({ query: { q = "", supplier, status, page: number } }) =>
    ok(
      page(
        purchases.filter(
          (one) =>
            (!supplier || one.supplier.id === supplier) &&
            (!status || one.status === status) &&
            `${one.number} ${one.supplier.name}`.includes(q),
        ),
        number,
      ),
    ),
  "GET /purchases/:id": ({ params }) =>
    find(params.id) ? ok(find(params.id)) : refuse(404, "NOT_FOUND"),
  "POST /purchases": ({ body }) => ok(create(body)),
  "PATCH /purchases/:id": ({ params, body: { version, ...body } }) =>
    open(params, (one) => save(one, { ...filled(body), version }) ?? ok(one)),
  "POST /purchases/:id/receive": ({ params, body: { version }, staff }) =>
    open(params, (one) => {
      const received = { at: new Date().toISOString(), by: staff.name };
      const failed = save(one, { version, status: "received", received });
      if (failed) return failed;
      const extra = Math.round(one.extraCost / one.pieces);
      for (const { skuId, productId, qty, cost } of one.lines) {
        changeStock(skuId, qty, "purchase", staff.name, one.number);
        setCost(productId, cost + extra);
      }
      return ok(one);
    }),
  "POST /purchases/:id/cancel": ({ params, body: { version } }) =>
    open(
      params,
      (one) => save(one, { version, status: "cancelled" }) ?? ok(one),
    ),
};
