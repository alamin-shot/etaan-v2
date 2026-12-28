import { done, ok, page, refuse, save, taka } from "./answer.mjs";
import { PRODUCTS } from "./products.mjs";

export const statusOf = ({ active = true, startsAt, endsAt }) => {
  const now = new Date();
  if (!active) return "off";
  if (new Date(startsAt) > now) return "scheduled";
  return endsAt && new Date(endsAt) <= now ? "ended" : "active";
};
export const codes = [
  {
    id: "dis_1",
    code: "WELCOME10",
    kind: "percent",
    value: 10,
    maxDiscount: 50000,
    minSpend: 100000,
    startsAt: "2026-12-01T00:00:00+06:00",
    endsAt: null,
    usageLimit: 500,
    perPhoneLimit: 1,
    excludeSaleItems: true,
    active: true,
    version: 1,
    used: 12,
    givenAway: taka(2400),
  },
];
export const sales = [];
const shown = (one) => ({ ...one, status: statusOf(one) });
const withNames = (items) =>
  items.map((item) => {
    const { name, price } = PRODUCTS.find(({ id }) => id === item.productId);
    return { ...item, name, price };
  });
const at = (list, { id }) => list.find((one) => one.id === id);
const read =
  (list) =>
  ({ params }) => {
    const one = at(list, params);
    return one ? ok(shown(one)) : refuse(404, "NOT_FOUND");
  };
const remove =
  (list, blocked, code) =>
  ({ params }) => {
    const one = at(list, params);
    if (blocked(one)) return refuse(409, code);
    list.splice(list.indexOf(one), 1);
    return done;
  };

// Discount codes and flash sales (BACKEND-ADMIN §§7–8).
export const DISCOUNTS = {
  "GET /discounts": ({ query: { q = "", status } }) =>
    ok(
      page(
        codes
          .map(shown)
          .filter(({ code }) => code.includes(q.toUpperCase()))
          .filter((one) => !status || one.status === status),
      ),
    ),
  "GET /discounts/:id": read(codes),
  "POST /discounts": ({ body }) => {
    if (codes.some(({ code }) => code === body.code))
      return refuse(409, "CODE_TAKEN");
    const id = `dis_${codes.length + 1}`;
    codes.unshift({ ...body, id, version: 1, used: 0, givenAway: taka(0) });
    return ok(shown(codes[0]));
  },
  "PATCH /discounts/:id": ({ params, body }) =>
    save(at(codes, params), body) ?? read(codes)({ params }),
  "DELETE /discounts/:id": remove(codes, ({ used }) => used, "ALREADY_USED"),
  "GET /promotions/category-products": () =>
    ok({
      items: PRODUCTS.slice(0, 2).map(({ id, name, price }) => ({
        ...{ productId: id, name, price },
      })),
      total: 2,
    }),
  "GET /flash-sales": () => ok(page(sales.map(shown))),
  "GET /flash-sales/:id": read(sales),
  "POST /flash-sales": ({ body }) => {
    const id = `sale_${sales.length + 1}`;
    sales.unshift({ ...body, items: withNames(body.items), id, version: 1 });
    return ok(shown(sales[0]));
  },
  "PATCH /flash-sales/:id": ({ params, body }) =>
    save(at(sales, params), { ...body, items: withNames(body.items) }) ??
    read(sales)({ params }),
  "DELETE /flash-sales/:id": remove(
    sales,
    (one) => statusOf(one) !== "scheduled",
    "ALREADY_STARTED",
  ),
};
