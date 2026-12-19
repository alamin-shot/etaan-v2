import type {
  AdminProductQuery,
  AdminProductRow,
  ProductOptions,
} from "@/types/api/admin/products";
import type { AdminMessages } from "@/types/forms/admin";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminListText } from "@/types/components/shared/admin-list";
import type { ProductBulkState } from "@/types/hooks/admin-products";

export type AdminProductsText = AdminMessages["products"];

export type ProductsViewProps = StaffAuthViewProps;

export type ProductsHeaderProps = {
  t: AdminProductsText;
  exportHref: string;
  canExport: boolean;
  canCreate: boolean;
};

export type ProductFiltersProps = {
  options: ProductOptions;
  t: AdminMessages;
};

// A list row with its price and date already worded on the server (no hydration drift).
export type ProductTableRow = AdminProductRow & {
  priceText: string;
  updatedText: string;
};

export type ProductsTableProps = {
  rows: ProductTableRow[];
  categories: FilterOption[];
  t: AdminMessages;
};

export type ProductCellText = {
  products: AdminProductsText;
  status: AdminMessages["productStatus"];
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
