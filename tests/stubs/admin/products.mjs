import { ok, page, refuse, taka } from "./answer.mjs";
import { lists } from "./lists.mjs";

const row = (id, name, price) => ({
  id,
  slug: id,
  name,
  status: "active",
  price: taka(price),
  compareAtPrice: null,
  version: 1,
  image: null,
  category: { id: "men/shirts", name: "Shirts" },
  stock: "in_stock",
  skuCount: 4,
  updatedAt: "2026-12-20T12:00:00+06:00",
  deletable: false,
});
export const PRODUCTS = [
  row("linen-shirt", "Linen shirt", 1500),
  row("cotton-polo", "Cotton polo", 1200),
  // Only the "change many" tests touch these two.
  row("plain-tee", "Plain tee", 500),
  row("rib-tank", "Rib tank", 400),
];

const editorCategories = [
  { value: "men/shirts", label: "Men / Shirts", sizeSet: "alpha" },
];

export const PRODUCT_CALLS = {
  "POST /categories": ({ body }) => {
    const { parentId, slug, name, sizeSet } = body;
    const id = `${parentId}/${slug}`;
    if (editorCategories.some(({ value }) => value === id))
      return refuse(409, "SLUG_TAKEN");
    editorCategories.push({ value: id, label: `Men / ${name}`, sizeSet });
    const shared = { kind: "category", hidden: true, scope: "full" };
    return ok({
      ...{ ...body, ...shared, id, productCount: 0, deletable: true },
      ...{ image: null, version: 1, formerPaths: [] },
    });
  },
  "GET /products": ({ query: { q = "" } }) => {
    const items = PRODUCTS.filter(({ name }) =>
      name.toLowerCase().includes(q.toLowerCase()),
    );
    const total = items.length;
    const summary = { total, active: total, lowStock: 0, outOfStock: 0 };
    return ok({ ...page(items), summary });
  },
  "GET /products/options": () =>
    ok({
      categories: [{ value: "men/shirts", label: "Men / Shirts" }],
      types: [{ value: "shirt", label: "Shirt" }],
      seasons: [],
      fits: [],
      editorCategories,
      ageGroups: [],
      colours: lists[0].items.map(({ id, name, swatch }) => ({
        value: id,
        label: name,
        swatch,
      })),
      sizeSets: { alpha: ["M", "L"] },
    }),
  "GET /categories": () =>
    ok({
      items: [
        {
          id: "men",
          kind: "audience",
          parentId: null,
          hidden: false,
          scope: "full",
          productCount: 2,
          deletable: false,
          name: "Men",
          depth: 0,
        },
      ],
      groups: [{ value: "men", label: "Men" }],
      sizeSets: ["alpha"],
    }),
};
