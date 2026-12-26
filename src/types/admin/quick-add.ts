import type { QUICK_ADD_KINDS } from "@/constants/admin/quick-add";
import type { ToolsText } from "@/types/admin/items";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { SelectFieldProps } from "@/types/components/shared/form-fields";

export type QuickAddKind = (typeof QUICK_ADD_KINDS)[number];
export type QuickAddText = ToolsText["add"];

export type QuickAddValues = {
  name: string;
  phone: string;
  swatch: string;
  parentId: string;
  sizeSet: string;
};

/** What the short form needs; null instead: this person can't add one here. */
export type QuickAddSetup = {
  kind: QuickAddKind;
  /** Categories only. */
  groups: FilterOption[];
  sizeSets: FilterOption[];
  t: QuickAddText;
  ui: AdminUiText;
};

export type QuickAddProps = {
  setup: QuickAddSetup;
  /** Collections only: what it starts with. */
  productIds?: readonly string[];
  /** The new one, to choose it at once. */
  onAdded: (added: FilterOption) => void;
};

export type QuickAddFieldsProps = { setup: QuickAddSetup };

export type SelectWithAddProps = SelectFieldProps & {
  add: QuickAddSetup | null;
};
