import type { StaffTime } from "@/types/admin/staff-time";
import type {
  AdminProductList,
  AdminProductRow,
  ProductOptions,
} from "@/types/api/admin/products";
import type { ItemsText } from "@/types/admin/items";
import type { ListSummaryProps } from "@/types/components/shared/admin-list";
import type { PanelText } from "@/types/components/shared/admin-side-panel";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  ProductChangeSetup,
  ProductQuick,
} from "@/types/components/pages/admin-product-change-parts";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type {
  ProductBulkState,
  ProductRowActionsState,
  ProductsTableState,
} from "@/types/hooks/admin-products";

export type AdminProductsText = AdminMessages["products"];

export type ProductsViewProps = StaffAuthViewProps;

export type ProductsSummaryProps = {
  summary: AdminProductList["summary"];
  /** The URL of the list being shown (page 1), to mark its card. */
  current: string;
  t: AdminMessages;
};

export type ProductFiltersProps = {
  options: ProductOptions;
  t: AdminMessages;
};

// A list row with its price and date already worded on the server (no hydration drift).
export type ProductTableRow = AdminProductRow & {
  priceText: string;
  updated: StaffTime;
  /** The thumbnail loads at once (first rows). */
  eager: boolean;
};

export type ProductsBarProps = Omit<ListSummaryProps, "t"> & {
  t: AdminMessages;
};

export type ProductsTableProps = {
  rows: ProductTableRow[];
  peek: PanelText;
  /** The bin is on: any product can be deleted, and restored for 30 days. */
  bin: boolean;
  tools: ItemsText;
  categories: FilterOption[];
  /** Quick edits and changes to many (plan 26 D); null while they are off. */
  changes: ProductChangeSetup | null;
  t: AdminMessages;
};

export type TableDialogsProps = ProductsTableProps & {
  table: ProductsTableState;
};

export type ProductCellText = {
  products: AdminProductsText;
  status: AdminMessages["productStatus"];
  /** Left out for roles that may only view: no actions column. */
  actions?: ProductRowActionsState;
  /** Price and stock open their editor. */
  quick?: ProductQuick;
};

export type ProductRowCardProps = ProductCellText & { row: ProductTableRow };

export type RowActionsProps = {
  row: ProductTableRow;
  actions: ProductRowActionsState;
  t: AdminProductsText["rowActions"];
};

export type RowActionsMenuProps = {
  actions: ProductRowActionsState;
  t: AdminMessages;
};

export type ProductBulkDialogsProps = {
  bulk: ProductBulkState;
  categories: FilterOption[];
  t: AdminMessages;
};

export type DensityToggleProps = { t: AdminProductsText };
