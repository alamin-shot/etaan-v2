import { done, ok, save, taka } from "./answer.mjs";

const next = ({ day, active }) => {
  if (!active) return null;
  const now = new Date();
  const month = now.getUTCMonth() + (now.getUTCDate() < day ? 0 : 1);
  return new Date(Date.UTC(now.getUTCFullYear(), month, day))
    .toISOString()
    .slice(0, 10);
};
const money = (amount) => ({ ...taka(0), amount });
const items = [
  {
    id: "rep-1",
    category: "packing",
    amount: money(500_000),
    note: "Boxes",
    day: 5,
    active: true,
    version: 1,
  },
];
const full = (one) => ({ ...one, nextOn: next(one) });

// Expenses that repeat every month (BACKEND-ADMIN §29).
export const REPEATING = {
  "GET /repeating-expenses": () =>
    ok({ items: items.map(full).toSorted((a, b) => a.day - b.day) }),
  "POST /repeating-expenses": ({ body }) => {
    const id = `rep-${items.length + 1}`;
    items.push({ ...body, amount: money(body.amount), id, version: 1 });
    return ok(full(items.at(-1)));
  },
  "PATCH /repeating-expenses/:id": ({ params, body }) => {
    const one = items.find(({ id }) => id === params.id);
    const failed = save(one, { ...body, amount: money(body.amount) });
    return failed ?? ok(full(one));
  },
  "DELETE /repeating-expenses/:id": ({ params }) => {
    items.splice(
      items.findIndex(({ id }) => id === params.id),
      1,
    );
    return done;
  },
};
