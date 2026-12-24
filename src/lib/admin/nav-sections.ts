import type { AdminNavItem, AdminNavSection } from "@/types/admin/nav";

// Menu items → one section per group, in menu order. Groups without a page this role may open
// don't appear.
export function navSections(items: readonly AdminNavItem[]) {
  const sections: AdminNavSection[] = [];
  for (const item of items) {
    const group = item.group ?? null;
    const last = sections.at(-1);
    if (last?.group === group) last.items.push(item);
    else sections.push({ group, items: [item] });
  }
  return sections;
}
