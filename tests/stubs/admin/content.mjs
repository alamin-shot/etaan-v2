import { ok, refuse, save } from "./answer.mjs";
import { withFullVideo } from "./videos.mjs";

const announcement = { messages: ["Free delivery"], href: null, version: 1 };
export const home = {
  version: 1,
  sections: ["New in", "Best sellers"].map((title, index) => ({
    id: `section-${index + 1}`,
    hidden: false,
    type: "productRail",
    title,
    query: { sort: "newest", pageSize: 8 },
    viewAllHref: "/c/men",
  })),
};
const block = (type, anchorId, rest) => ({ type, anchorId, ...rest });
export const page = (slug, title, faq) => ({
  slug,
  title,
  description: "About this page.",
  updatedAt: "2026-12-01T12:00:00+06:00",
  blocks: [
    block("heading", "who-we-are", { level: 2, text: "Who we are" }),
    block("paragraph", "p1", { text: "We make clothes in Dhaka." }),
    block("list", "list", { ordered: false, items: ["Shirts", "Dresses"] }),
  ],
  ...(faq && { faq }),
  version: 1,
});
const question = {
  anchorId: "cod",
  question: "Can I pay cash?",
  answer: "Yes.",
};
export const pages = [
  page("about", "About us"),
  page("terms", "Terms"),
  page("faq", "Questions", [question]),
];
export const guides = [
  {
    id: "mens-shirts",
    title: "Men's shirts",
    diagram: "top",
    measurements: [
      { point: "chest", label: "Chest", howTo: "Around the widest part." },
    ],
    sizes: [
      { code: "M", label: "M", cm: [100] },
      { code: "L", label: "L", cm: [106] },
    ],
    version: 1,
    categoryIds: ["men/shirts"],
  },
];
const pageOf = ({ params }) => pages.find(({ slug }) => slug === params.slug);
const guideOf = ({ params }) => guides.find(({ id }) => id === params.id);
const read = (find) => (call) => {
  const found = find(call);
  return found ? ok(found) : refuse(404, "NOT_FOUND");
};
const write = (find) => (call) => {
  const record = find(call);
  return save(record, call.body) ?? ok(record);
};

// Content (BACKEND-ADMIN §10).
export const CONTENT = {
  "GET /content/home": read(() => home),
  "PUT /content/home": (call) => {
    call.body.sections = call.body.sections.map(withFullVideo);
    return write(() => home)(call);
  },
  "GET /content/announcement": read(() => announcement),
  "PUT /content/announcement": write(() => announcement),
  "GET /content/pages/:slug": read(pageOf),
  "PUT /content/pages/:slug": write(pageOf),
  "GET /content/size-guides/:id": read(guideOf),
  "PUT /content/size-guides/:id": write(guideOf),
};
