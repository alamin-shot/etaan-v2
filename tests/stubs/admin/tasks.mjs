import { ok, page, refuse, save } from "./answer.mjs";
import { staffOf } from "./auth.mjs";
import { customers } from "./customers.mjs";
import { orders } from "./orders.mjs";
import { PRODUCTS } from "./products.mjs";

const HOUR = 3_600_000;
const PEOPLE = ["owner", "support"].map((role) => {
  const { id, name } = staffOf(role);
  return { id, name };
});
const person = (id) => PEOPLE.find((one) => one.id === id);
const LABELS = {
  orders: (id) => orders.find((one) => one.id === id)?.number,
  products: (id) => PRODUCTS.find((one) => one.id === id)?.name,
  customers: (id) => customers.find((one) => one.id === id)?.name,
};
const about = (one) => one && { ...one, label: LABELS[one.kind](one.id) };
const task = (id, text, hours, personId, on = null) => ({
  ...{ id, text, person: person(personId), about: about(on) },
  dueAt: hours && new Date(Date.now() + hours * HOUR).toISOString(),
  ...{ by: "Test Owner", doneAt: null, version: 1 },
});
export const tasks = [
  task("task-1", "Order more boxes", -5, "staff-owner"),
  task("task-2", "Call back about the size", 30, "staff-support", {
    kind: "orders",
    id: "ord_1",
  }),
];
const due = ({ dueAt }) => dueAt ?? "9999";
const find = (id) => tasks.find((one) => one.id === id);

// Tasks between staff (BACKEND-ADMIN §31).
export const TASKS = {
  "GET /tasks/people": () => ok({ items: PEOPLE }),
  "GET /tasks": ({ query: { view, kind, id, page: number }, staff }) => {
    const open = tasks.filter(({ doneAt }) => !doneAt);
    const mine = open.filter(({ person: who }) => who.id === staff.id);
    const done = tasks.filter(({ doneAt }) => doneAt);
    const items = { mine, team: open, done }[view]
      .filter((one) => !id || (one.about?.kind === kind && one.about.id === id))
      .toSorted((a, b) => due(a).localeCompare(due(b)));
    const counts = { mine: mine.length, team: open.length };
    return ok({ ...page(items, number), counts });
  },
  "POST /tasks": ({ body, staff }) => {
    const { personId, about: on, ...rest } = body;
    const id = `task-${Date.now()}`;
    tasks.push({
      ...{ ...task(id, "", 0, personId, on), ...rest },
      by: staff.name,
    });
    return ok(find(id));
  },
  "PATCH /tasks/:id": ({ params, body: { personId, ...body } }) => {
    const one = find(params.id);
    return save(one, { ...body, person: person(personId) }) ?? ok(one);
  },
  "POST /tasks/:id/done": ({ params, body }) => {
    const one = find(params.id);
    if (!one) return refuse(404, "NOT_FOUND");
    one.doneAt = body.done ? new Date().toISOString() : null;
    return ok(one);
  },
};
