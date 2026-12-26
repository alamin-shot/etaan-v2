import { done, ok, page, refuse, save, taka } from "./answer.mjs";

const HOUR = 3_600_000;
const ago = (hours) => new Date(Date.now() - hours * HOUR).toISOString();
const day = (hours) => ago(hours).slice(0, 10);
const money = (amount) => ({ ...taka(0), amount });

const expense = (id, category, taka, note, hours) => ({
  id,
  category,
  note,
  date: day(hours),
  amount: money(taka * 100),
  by: "Test Owner",
  version: 1,
});
export const expenses = [
  expense("exp-1", "ads", 12_000, "Facebook, December", 30),
  expense("exp-2", "packing", 3_400, "300 boxes", 80),
  expense("exp-3", "rent", 45_000, "", 500),
];
const byDay = (a, b) => b.date.localeCompare(a.date);

const photo = (id, alt, uses, hours) => ({
  id,
  url: "/mock/products/dress-beige-front.webp",
  width: 1200,
  height: 1600,
  alt,
  uses,
  uploadedAt: ago(hours),
});
const linen = { type: "product", id: "linen-shirt", label: "Linen shirt" };
let photos = [
  photo("med_linenfront1", "Linen shirt, front", [linen], 20),
  photo("med_oldbanner01", "Old banner", [], 900),
];

// Expenses and the photo library (BACKEND-ADMIN §18).
export const OFFICE = {
  "GET /expenses": ({ query: { category, from, to, page: number } }) => {
    const items = expenses
      .filter((one) => !category || one.category === category)
      .filter(({ date }) => (!from || date >= from) && (!to || date <= to))
      .sort(byDay);
    const sum = items.reduce((all, { amount }) => all + amount.amount, 0);
    return ok({ ...page(items, number), sum: money(sum) });
  },
  "POST /expenses": ({ body, staff }) => {
    const id = `exp-${expenses.length + 1}-${Date.now()}`;
    const amount = money(body.amount);
    expenses.push({ ...body, amount, id, by: staff.name, version: 1 });
    return ok(expenses.at(-1));
  },
  "PATCH /expenses/:id": ({ params, body }) => {
    const one = expenses.find(({ id }) => id === params.id);
    return save(one, { ...body, amount: money(body.amount) }) ?? ok(one);
  },
  "DELETE /expenses/:id": ({ params }) => {
    expenses.splice(
      expenses.findIndex(({ id }) => id === params.id),
      1,
    );
    return done;
  },
  "GET /media": ({ query: { q = "", used, page: number } }) =>
    ok(
      page(
        photos
          .filter(({ alt }) => alt.toLowerCase().includes(q.toLowerCase()))
          .filter(({ uses }) => !used || (used === "yes") === uses.length > 0),
        number,
      ),
    ),
  "DELETE /media/:id": ({ params }) => {
    const one = photos.find(({ id }) => id === params.id);
    if (one?.uses.length) return refuse(409, "IN_USE");
    photos = photos.filter(({ id }) => id !== params.id);
    return done;
  },
};
