import type {
  AdminProductList,
  AdminProductQuery,
  AdminProductRow,
  ProductOptions,
} from "@/types/api/admin/products";
import type { AdminMessages } from "@/types/forms/admin";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminListText } from "@/types/components/shared/admin-list";
import type {
  ProductBulkState,
  ProductRowActionsState,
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
  updatedText: string;
  /** The thumbnail loads at once (first rows). */
  eager: boolean;
};

export type ProductsTableProps = {
  rows: ProductTableRow[];
  categories: FilterOption[];
  t: AdminMessages;
};

export type ProductCellText = {
  products: AdminProductsText;
  status: AdminMessages["productStatus"];
  /** Left out for roles that may only view: no actions column. */
  actions?: ProductRowActionsState;
};

export type RowActionsProps = {
  row: ProductTableRow;
  actions: ProductRowActionsState;
  t: AdminProductsText["rowActions"];
};

export type RowActionsMenuProps = {
  actions: ProductRowActionsState;
  t: AdminMessages;
};

export type ProductNameCellProps = {
  row: ProductTableRow;
  t: AdminProductsText;
};

export type ProductThumbProps = { row: ProductTableRow };

export type ProductBulkDialogsProps = {
  bulk: ProductBulkState;
  categories: FilterOption[];
  t: AdminMessages;
};

export type ProductsPagerProps = {
  query: AdminProductQuery;
  total: number;
  pageSize: number;
  t: AdminListText;
};

export type DensityToggleProps = { t: AdminProductsText };
