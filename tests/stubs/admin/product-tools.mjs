import { done, ok, page, refuse, save, taka } from "./answer.mjs";
import { detailOf } from "./product-details.mjs";
import { PRODUCTS } from "./products.mjs";

export const collections = [
  {
    id: "eid-2027",
    name: "Eid 2027",
    active: true,
    onHome: true,
    productIds: ["cotton-polo", "linen-shirt"],
    updatedAt: "2026-12-20T12:00:00+06:00",
    version: 1,
  },
];
const find = (id) => collections.find((one) => one.id === id);
const full = ({ productIds, ...one }) => ({
  ...one,
  products: productIds.map((id) => PRODUCTS.find((row) => row.id === id)),
});
const taken = (name, id) =>
  collections.some((one) => one.name === name && one.id !== id);

/** A draft made from one line of the file. */
function draft({ line, name, price, colours, sizes, ...rest }) {
  const id = name.toLowerCase().replace(/\W+/g, "-");
  if (PRODUCTS.some((one) => one.id === id)) return null;
  PRODUCTS.push({
    ...PRODUCTS[0],
    id,
    slug: id,
    name,
    status: "draft",
    price: taka(price / 100),
    stock: "out",
    skuCount: colours.length * sizes.length,
    deletable: true,
  });
  const stock = colours.flatMap((colour) =>
    sizes.map((size) => ({ colour, size, qty: 0 })),
  );
  Object.assign(detailOf({ id }), rest, {
    name,
    price,
    colours,
    sizes,
    stock,
    status: "draft",
    photos: [],
    deletable: true,
  });
  return { line, id, name };
}

// Import and collections (BACKEND-ADMIN §17).
export const PRODUCT_TOOLS = {
  "POST /products/import": ({ body: { rows } }) => {
    const tried = rows.map((row) => ({ row, made: draft(row) }));
    return ok({
      created: tried.flatMap(({ made }) => made ?? []),
      refused: tried
        .filter(({ made }) => !made)
        .map(({ row }) => ({ line: row.line, code: "NAME_TAKEN" })),
    });
  },
  "GET /collections": ({ query: { q = "", page: number } }) =>
    ok(
      page(
        collections
          .filter(({ name }) => name.toLowerCase().includes(q.toLowerCase()))
          .map((one) => ({ ...one, products: one.productIds.length })),
        number,
      ),
    ),
  "GET /collections/options": () =>
    ok({
      items: collections
        .filter(({ active }) => active)
        .map(({ id, name }) => ({ id, name })),
    }),
  "GET /collections/:id": ({ params }) =>
    find(params.id) ? ok(full(find(params.id))) : refuse(404, "NOT_FOUND"),
  "POST /collections": ({ body }) => {
    if (taken(body.name)) return refuse(409, "NAME_TAKEN");
    const id = `collection-${collections.length + 1}`;
    const updatedAt = new Date().toISOString();
    collections.push({ ...body, id, onHome: false, updatedAt, version: 1 });
    return ok(full(find(id)));
  },
  "PATCH /collections/:id": ({ params, body }) => {
    if (taken(body.name, params.id)) return refuse(409, "NAME_TAKEN");
    return save(find(params.id), body) ?? ok(full(find(params.id)));
  },
  "DELETE /collections/:id": ({ params }) => {
    if (find(params.id).onHome) return refuse(409, "IN_USE");
    collections.splice(collections.indexOf(find(params.id)), 1);
    return done;
  },
};
