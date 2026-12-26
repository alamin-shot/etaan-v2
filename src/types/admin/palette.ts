import type { AdminNavItem } from "@/types/admin/nav";
import type { AdminIconName } from "@/types/components/shared/admin-icon";

export type PaletteGroup = "pages" | "orders" | "products";

// One row of the Ctrl K search.
export type PaletteItem = {
  /** Unique in the list. */
  id: string;
  group: PaletteGroup;
  label: string;
  /** Grey text behind the label, e.g. the customer. */
  detail?: string;
  icon: AdminIconName;
  href: AdminNavItem["href"];
};

export type PaletteSearchState = {
  items: PaletteItem[];
  status: "idle" | "searching" | "done" | "failed";
};

export type PaletteSearch = PaletteSearchState & {
  search: (query: string) => void;
};
