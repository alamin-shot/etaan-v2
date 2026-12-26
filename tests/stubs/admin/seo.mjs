import { ok, refuse, save } from "./answer.mjs";

const IDS =
  "home about contact faq shipping returns-policy privacy terms size-guide";
const pages = IDS.split(" ").map((id) => ({
  type: id === "home" ? "home" : "page",
  id,
  title: "",
  description: "",
  version: 1,
  updatedAt: null,
}));
const category = {
  id: "men",
  kind: "audience",
  parentId: null,
  hidden: false,
  scope: "full",
  productCount: 2,
  deletable: false,
  name: "Men",
  description: "Everything for men.",
  seoTitle: "",
  seoDescription: "",
  image: null,
  slug: "men",
  sizeSet: "alpha",
  version: 1,
  formerPaths: [],
};
const pageOf = ({ params }) => pages.find(({ id }) => id === params.id);

// Search texts of pages, and the one category of the list.
export const SEO = {
  "GET /seo/pages": () => ok({ items: pages }),
  "GET /seo/pages/:type/:id": (call) =>
    pageOf(call) ? ok(pageOf(call)) : refuse(404, "NOT_FOUND"),
  "PUT /seo/pages/:type/:id": (call) => {
    const updatedAt = new Date().toISOString();
    return save(pageOf(call), { ...call.body, updatedAt }) ?? ok(pageOf(call));
  },
  "GET /categories/:id": ({ params }) =>
    params.id === category.id ? ok(category) : refuse(404, "NOT_FOUND"),
  "PATCH /categories/:id": ({ body }) =>
    save(category, { ...body, image: null }) ?? ok(category),
};
