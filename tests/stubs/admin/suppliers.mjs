import { ok, page, refuse, save, taka } from "./answer.mjs";

const supplier = (id, name, phone) => ({
  id,
  name,
  phone,
  email: "",
  address: "Islampur, Dhaka",
  note: "",
  active: true,
  version: 1,
});
export const suppliers = [
  supplier("sup-1", "Islampur Fabrics", "01711000031"),
  supplier("sup-2", "Mirpur Knit", "01711000032"),
];
/** Filled by purchases.mjs. */
export const bought = { of: () => [] };

const row = (one) => {
  const mine = bought.of(one.id);
  const received = mine.filter(({ status }) => status === "received");
  const spent = received.reduce((sum, { total }) => sum + total.amount, 0);
  return {
    ...one,
    purchases: received.length,
    spent: { ...taka(0), amount: spent },
    lastPurchaseAt: received[0]?.received.at ?? null,
    recent: mine.slice(0, 10),
  };
};
const find = (id) => suppliers.find((one) => one.id === id);

// Suppliers (BACKEND-ADMIN §16).
export const SUPPLIERS = {
  "GET /suppliers": ({ query: { q = "", page: number } }) =>
    ok(
      page(
        suppliers
          .filter(({ name }) => name.toLowerCase().includes(q.toLowerCase()))
          .map(row),
        number,
      ),
    ),
  "GET /suppliers/options": () =>
    ok({
      items: suppliers
        .filter(({ active }) => active)
        .map(({ id, name }) => ({ id, name })),
    }),
  "GET /suppliers/:id": ({ params }) =>
    find(params.id) ? ok(row(find(params.id))) : refuse(404, "NOT_FOUND"),
  "POST /suppliers": ({ body }) => {
    if (suppliers.some(({ name }) => name === body.name))
      return refuse(409, "NAME_TAKEN");
    const one = { ...body, id: `sup-${suppliers.length + 1}`, version: 1 };
    suppliers.push(one);
    return ok(row(one));
  },
  "PATCH /suppliers/:id": ({ params, body }) => {
    const one = find(params.id);
    return save(one, body) ?? ok(row(one));
  },
};
