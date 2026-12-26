import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { isSlug } from "@/lib/catalog/is-slug";
import { ownPagesMemory } from "@/services/content/own-pages-memory";

// "/eid-offer": a page staff added (plan 26 C)? One nobody knows may be brand new, so the list is
// read once more. No list at all (backend down) counts as "yes": an outage never makes a 404.
export async function isOwnPage(pathname: string) {
  const slug = pathname.replace(/\/+$/, "").slice(1);
  if (!isModuleOn("contentTools") || !isSlug(slug)) return false;
  const has = (pages: { slug: string }[] | null) =>
    pages === null || pages.some((page) => page.slug === slug);
  return (
    has(await ownPagesMemory.current()) || has(await ownPagesMemory.recheck())
  );
}
