import { EDITOR_FIELD_TABS, EDITOR_TABS } from "@/constants/admin/products";
import type { EditorTab } from "@/types/hooks/admin-product-editor";

const FIELD_TABS = Object.entries(EDITOR_FIELD_TABS);

// The tab of one editor field (Basics holds every field not listed elsewhere).
function tabOf(field: string): EditorTab {
  const found = FIELD_TABS.find(([, fields]) =>
    fields.some((name) => name === field),
  );
  return EDITOR_TABS.find((tab) => tab === found?.[0]) ?? "basics";
}

// The first tab, in tab order, that holds a field with an error.
export function firstErrorTab(fields: readonly string[]): EditorTab {
  const tabs = fields.map(tabOf);
  return EDITOR_TABS.find((tab) => tabs.includes(tab)) ?? "basics";
}
