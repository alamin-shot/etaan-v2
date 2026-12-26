import { ok, refuse, save } from "./answer.mjs";

const list = (kind, rows) => ({
  kind,
  version: 1,
  items: rows.map(([id, name, uses = 0, more = {}]) => ({
    ...{ id, name, uses, hidden: false },
    ...more,
  })),
});
export const lists = [
  list("colours", [
    ["white", "White", 2, { swatch: "#ffffff" }],
    ["bottle", "Bottle green", 0, { swatch: "#1f5f4a" }],
  ]),
  list("size-sets", [["alpha", "Letters", 2, { sizes: ["S", "M", "L"] }]]),
  list("product-types", [["shirt", "Shirt", 2]]),
  list("fits", [["regular", "Regular", 0]]),
  list("seasons", [["eid", "Eid", 0]]),
  list("order-tags", [
    ["gift", "Gift", 0],
    ["urgent", "Urgent", 0],
  ]),
  list("expense-kinds", [
    ["packing", "Packing", 1],
    ["travel", "Travel", 0],
    ["other", "Other", 0],
  ]),
  list("return-reasons", [
    ["size", "Wrong size", 1],
    ["damaged", "Damaged", 0],
    ["wrong_item", "Wrong item", 0],
    ["changed_mind", "Changed their mind", 0],
  ]),
];
let made = 0;

// The shop's own lists (BACKEND-ADMIN §24).
export const LISTS = {
  "GET /lists": () => ok({ lists }),
  "POST /lists/:kind": ({ params, body }) => {
    const { items } = lists.find(({ kind }) => kind === params.kind);
    if (items.some(({ name }) => name === body.name))
      return refuse(409, "NAME_TAKEN");
    const id = body.name.toLowerCase().replace(/\W+/g, "-");
    items.push({ ...body, id, uses: 0, hidden: false });
    return ok({ id, name: body.name });
  },
  "PUT /lists/:kind": ({ params, body }) => {
    const one = lists.find(({ kind }) => kind === params.kind);
    const kept = new Set(body.items.map(({ id }) => id));
    if (one.items.some(({ id, uses }) => uses && !kept.has(id)))
      return refuse(409, "IN_USE");
    const items = body.items.map((item) => ({
      ...item,
      id: item.id ?? `new-${(made += 1)}`,
      uses: one.items.find(({ id }) => id === item.id)?.uses ?? 0,
    }));
    return save(one, { version: body.version, items }) ?? ok(one);
  },
};
