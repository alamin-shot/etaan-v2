import { ok, page, refuse, save, taka } from "./answer.mjs";
import { orderRow, orders } from "./orders.mjs";

const customer = (id, name, phone, refused, group, tags) => ({
  id,
  name,
  phone,
  orders: 4,
  spent: taka(6200),
  refused,
  group,
  tags,
  lastOrderAt: "2026-12-20T12:00:00+06:00",
  blocked: false,
  version: 1,
  email: null,
  firstOrderAt: "2026-08-02T12:00:00+06:00",
  blockedReason: null,
  addresses: [orders[0].address],
  recentOrders: [orderRow(orders[0])],
  notes: [],
});
export const customers = [
  customer("cus_nadia", "Nadia Rahman", "+8801711000001", 0, "best", [
    "wholesale",
  ]),
  customer("cus_rafi", "Rafi Karim", "+8801711000002", 3, "risky", []),
];
const find = (id) => customers.find((one) => one.id === id);
const matching = ({ q = "", status, group, tag }) =>
  customers
    .filter(({ name }) => name.toLowerCase().includes(q.toLowerCase()))
    .filter((c) => (status === "refused" ? c.refused > 0 : true))
    .filter((c) => (status === "blocked" ? c.blocked : true))
    .filter((c) => !group || c.group === group)
    .filter((c) => !tag || c.tags.includes(tag));

// Customers (BACKEND-ADMIN §5).
export const CUSTOMERS = {
  "GET /customers": ({ query }) => ok(page(matching(query), query.page)),
  "GET /customers/export": ({ query }) => ok({ items: matching(query) }),
  "POST /customers": ({ body }) => {
    if (customers.some(({ phone }) => phone === body.phone))
      return refuse(409, "PHONE_TAKEN");
    const id = `cus_${customers.length + 1}`;
    customers.push({
      ...customer(id, body.name, body.phone, 0, "new", body.tags),
      email: body.email,
      orders: 0,
      spent: taka(0),
      firstOrderAt: null,
      lastOrderAt: null,
      addresses: [],
      recentOrders: [],
    });
    return ok(find(id));
  },
  "PATCH /customers/:id": ({ params, body }) => {
    const one = find(params.id);
    return save(one, body) ?? ok(one);
  },
  "GET /customers/:id": ({ params }) =>
    find(params.id) ? ok(find(params.id)) : refuse(404, "NOT_FOUND"),
  "POST /customers/:id/notes": ({ params, body, staff }) => {
    const at = new Date().toISOString();
    const { notes } = find(params.id);
    notes.unshift({
      id: `note-${notes.length + 1}`,
      at,
      author: staff.name,
      ...body,
    });
    return ok(find(params.id));
  },
  "POST /customers/:id/block": ({ params, body }) => {
    const { reason, ...rest } = body;
    const blockedReason = rest.blocked ? reason : null;
    const one = find(params.id);
    return save(one, { ...rest, blockedReason }) ?? ok(one);
  },
};
