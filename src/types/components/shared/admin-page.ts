import type { Route } from "next";
import type { ReactNode } from "react";
import type { RowData } from "@tanstack/react-table";

import type {
  AdminColumn,
  ListPagerProps,
} from "@/types/components/shared/admin-list";
import type { ListTools } from "@/types/admin/list-tools";
import type { Money } from "@/types/api/catalog";
import type { PermissionCode } from "@/types/admin/staff";
import type { ToolColumnsInput } from "@/types/components/shared/admin-items";
import type { TabLinksProps } from "@/types/components/ui/tabs";
import type { RawSearchParams } from "@/types/params/listing";
import type { AdminMessages } from "@/types/forms/admin";

/** A page with filters, or one that starts from the address (?copy=…). */
export type SearchViewProps = { searchParams: Promise<RawSearchParams> };
/** The page of one item. */
export type ItemViewProps = { params: Promise<{ id: string }> };

export type ModulePageProps<T extends string = string> = {
  title: string;
  description?: string;
  /** Buttons at the end of the title row; they may load on their own. */
  actions?: ReactNode;
  /** Editors: the link back to the list. */
  back?: { href: Route<T>; label: string };
  /** Shown while the content loads; a list's shape when left out. */
  skeleton?: ReactNode;
  /** Narrow, for forms. */
  narrow?: boolean;
  children: ReactNode;
};

/** A read-only list, rendered on the server: a table, cards on a phone, pages. */
export type AdminListProps<T extends RowData> = {
  caption: string;
  rows: readonly T[];
  columns: readonly AdminColumn<T>[];
  /** One row as a card on a phone. */
  card: (row: T) => ReactNode;
  rowId: (row: T) => string;
  rowName: (row: T) => string;
  /** Shown when there are no rows; the default blames the filters. */
  empty?: ReactNode;
  /** Leave out for a list without pages. */
  pages?: Pick<ListPagerProps, "page" | "pageSize" | "total" | "hrefFor">;
  /** Sorting, columns, ticks and row menus (plan 26); null while they are off. */
  tools?: ListTools | null;
  /** What the row menu needs to know; leave out for rows without a menu. */
  item?: ToolColumnsInput<T>["item"];
  t: AdminMessages["list"];
};

export type NewButtonProps<T extends string = string> = {
  href: Route<T>;
  label: string;
  permission: PermissionCode;
};

/** A module with pages side by side: ModulePage with a row of tabs. */
export type ModuleTabsProps<T extends string = string> = Omit<
  ModulePageProps,
  "back"
> &
  Pick<TabLinksProps<T>, "label" | "items" | "value">;

export type DownloadLinkProps = { href: string; children: ReactNode };

export type AmountProps = {
  money: Money;
  /** Money that went out. */
  minus?: boolean;
};

export type RowLinkProps<T extends string = string> = {
  href: Route<T>;
  children: ReactNode;
};

/** One row of a list on a phone. */
export type RowCardProps = {
  title: ReactNode;
  /** At the end of the first line: a badge or an amount. */
  side?: ReactNode;
  /** Grey details under it; empty ones are left out. */
  details?: readonly ReactNode[];
  children?: ReactNode;
};

export type PrintLinkProps = { href: `/admin/${string}`; children: ReactNode };

export type FactsProps = {
  items: readonly { label: string; value: ReactNode }[];
  className?: string;
};
