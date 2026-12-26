import type {
  LIST_EXPORTS,
  LIST_SIZES,
  LIST_SORTS,
} from "@/constants/admin/list-tools";
import type { ItemAction, ItemKind, ToolsText } from "@/types/admin/items";
import type { ListView } from "@/types/admin/workspace";
import type { ListSort } from "@/types/components/shared/admin-list";

export type ListName = keyof typeof LIST_SORTS;
export type ListSize = (typeof LIST_SIZES)[number];
export type ExportList = keyof typeof LIST_EXPORTS;

/** What one browser remembers of a list: rows per page and the columns that are off. */
export type ListPrefs = { size: ListSize; hidden: readonly string[] };
export type AllListPrefs = Partial<Record<ListName, ListPrefs>>;

/** A list with the tools of plan 26; null while they are switched off. */
export type ListTools = {
  list: ListName;
  prefs: ListPrefs;
  sort?: ListSort;
  sortable: readonly string[];
  /** Goes to the backend with the filters. */
  query: { sort?: string; pageSize: number };
  /** The filters of the address, without page: another view starts with nothing ticked. */
  search: string;
  items: { kind: ItemKind; actions: readonly ItemAction[] } | null;
  exportHref: `/admin/${string}` | null;
  /** Saved with the account; null: that part is off. */
  views: ListView[] | null;
  t: ToolsText;
};
