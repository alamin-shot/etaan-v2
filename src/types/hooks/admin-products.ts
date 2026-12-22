import type { PRODUCT_BULK_ACTIONS } from "@/constants/admin/products";
import type { ProductTableRow } from "@/types/components/pages/admin-products";
import type { DropdownItem } from "@/types/components/ui/menu";
import type { RowMenuState } from "@/types/hooks/menu";
import type {
  BulkAction,
  TableDensity,
} from "@/types/components/shared/admin-list";
import type {
  BulkSelectionState,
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
  setNotice: (notice: BulkNotice | null) => void;
  confirm: () => void;
};

export type TableDensityState = {
  density: TableDensity;
  setDensity: (density: TableDensity) => void;
};

export type RowDialog = "archive" | "delete";

// useProductRowActions: the ⋯ menu shared by every row, its two confirms and their saves.
export type ProductRowActionsState = {
  menu: RowMenuState<ProductTableRow>;
  items: DropdownItem[];
  /** This role gets the actions column. */
  canEdit: boolean;
  canOpenMenu: boolean;
  choose: (id: string) => void;
  dialog: RowDialog | null;
  closeDialog: () => void;
  confirm: () => void;
  pending: boolean;
};

// useProductsTable: everything the products table leaf needs.
export type ProductsTableState = {
  list: ListParamsState;
  bulk: ProductBulkState;
  actions: ProductRowActionsState;
  density: TableDensityState;
  /** The bulk bar's buttons for this role. */
  bulkButtons: BulkAction[];
};
