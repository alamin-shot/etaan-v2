import { ok, refuse } from "./answer.mjs";
import { pages } from "./content.mjs";
import { collections } from "./product-tools.mjs";

const own = () => pages.filter(({ hidden }) => hidden !== undefined);

// What customers see of pages staff added (BACKEND-ADMIN §26); null: not one of these addresses.
export function shopContent(pathname) {
  if (pathname === "/catalog/collections") {
    const items = collections.filter(({ active }) => active);
    return ok({ items: items.map(({ id, name }) => ({ id, name })) });
  }
  if (pathname === "/content/pages") {
    const shown = own().filter(({ hidden }) => !hidden);
    return ok({ items: shown.map(({ slug, title }) => ({ slug, title })) });
  }
  const slug = /^\/content\/pages\/([^/]+)$/.exec(pathname)?.[1];
  const page = own().find((one) => one.slug === slug);
  if (!page) return null;
  return page.hidden ? refuse(404, "NOT_FOUND") : ok(page);
}
