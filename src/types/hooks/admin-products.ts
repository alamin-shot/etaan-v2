import type { PRODUCT_BULK_ACTIONS } from "@/constants/admin/products";
import type { TableDensity } from "@/types/components/shared/admin-list";
import type {
  BulkSelectionState,
  HasPermission,
  ListParamsState,
} from "@/types/hooks/admin-list";

export type ProductBulkAction = (typeof PRODUCT_BULK_ACTIONS)[number];

export type BulkNotice = { kind: "done" | "error"; text: string };

// useProductBulk: the ticked rows, the open confirm dialog and the save.
export type ProductBulkState = {
  selection: BulkSelectionState;
  dialog: ProductBulkAction | null;
  open: (action: ProductBulkAction) => void;
  close: () => void;
  categoryId: string;
  setCategoryId: (id: string) => void;
  pending: boolean;
  notice: BulkNotice | null;
  confirm: () => void;
};

export type TableDensityState = {
  density: TableDensity;
  setDensity: (density: TableDensity) => void;
};

// useProductsTable: everything the products table leaf needs.
export type ProductsTableState = {
  list: ListParamsState;
  bulk: ProductBulkState;
  density: TableDensityState;
  can: HasPermission;
  // CSV download of the ticked rows.
  exportHref: string;
};
