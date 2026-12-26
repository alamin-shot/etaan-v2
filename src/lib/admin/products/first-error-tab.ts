import { EDITOR_TABS } from "@/constants/admin/products";
import { tabOfField } from "@/lib/admin/products/tab-of-field";
import type { EditorTab } from "@/types/hooks/admin-product-editor";

// The first tab, in tab order, that holds a field with an error.
export function firstErrorTab(fields: readonly string[]): EditorTab {
  const tabs = fields.map(tabOfField);
  return EDITOR_TABS.find((tab) => tabs.includes(tab)) ?? "basics";
}
