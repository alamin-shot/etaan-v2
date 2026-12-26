import { ok, refuse, save } from "./answer.mjs";
import { guides, page, pages } from "./content.mjs";
import { PRODUCTS } from "./products.mjs";

const link = (label, href) => ({ label, href, hidden: false });
const part = (id, label, columns) => ({
  ...{ id, label, version: 1, hasPrevious: false, top: [], sale: [] },
  columns: columns.map(([title, ...links]) => ({
    ...{ title, hidden: false },
    links: links.map(([text, href]) => link(text, href)),
  })),
});
export const menu = [
  part("men", "Men", [["Topwear", ["Shirts", "/c/men/shirts"]]]),
  part("women", "Women", []),
  part("juniors", "Juniors", []),
  part("footer", "Footer", [
    ["Help", ["Contact", "/contact"]],
    ["Company", ["About us", "/about"]],
  ]),
];
const earlier = {};
const partOf = ({ part: id }) => menu.find((one) => one.id === id);
const arranged = { version: 1, products: [] };
const arrangement = (id) => ({
  category: { id, name: "Shirts" },
  version: arranged.version,
  products: arranged.products.map((one) =>
    PRODUCTS.find((product) => product.id === one),
  ),
});

// Menu, own pages, new size guides, order in a category (BACKEND-ADMIN §§25–27).
export const OWN_CONTENT = {
  "GET /content/menu": () => ok({ parts: menu }),
  "PUT /content/menu/:part": ({ params, body }) => {
    const one = partOf(params);
    const hrefs = body.columns.flatMap(({ links }) => links);
    if (hrefs.some(({ href }) => href === "/nowhere"))
      return refuse(422, "UNKNOWN_LINK");
    const before = structuredClone(one);
    const refused = save(one, { ...body, hasPrevious: true });
    if (!refused) earlier[one.id] = before;
    return refused ?? ok(one);
  },
  "POST /content/menu/:part/back": ({ params, body }) => {
    const one = partOf(params);
    const before = earlier[one.id];
    if (!before) return refuse(409, "NO_PREVIOUS");
    return save(one, { ...before, version: body.version }) ?? ok(one);
  },
  "GET /content/pages": () =>
    ok({
      items: pages.map(({ slug, title, hidden }) => ({
        ...{ slug, title, fixed: hidden === undefined },
        hidden: Boolean(hidden),
      })),
    }),
  "POST /content/pages": ({ body: { slug, title } }) => {
    if (pages.some((one) => one.slug === slug))
      return refuse(409, "SLUG_TAKEN");
    pages.push({ ...page(slug, title), hidden: true });
    return ok(pages.at(-1));
  },
  "GET /content/size-guides": () =>
    ok({ items: guides.map(({ id, title }) => ({ id, title })) }),
  "POST /content/size-guides": ({ body: { title, copyOf } }) => {
    const from = guides.find(({ id }) => id === copyOf);
    const id = `guide-${guides.length + 1}`;
    guides.push({ ...structuredClone(from), id, title, categoryIds: [] });
    return ok(guides.at(-1));
  },
  "GET /products/arrange": ({ query }) => ok(arrangement(query.category)),
  "PUT /products/arrange": ({ body }) => {
    const { category, version, productIds } = body;
    return (
      save(arranged, { version, products: productIds }) ??
      ok(arrangement(category))
    );
  },
};
