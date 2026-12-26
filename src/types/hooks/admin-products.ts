import type { PRODUCT_BULK_ACTIONS } from "@/constants/admin/products";
import type {
  ProductCellText,
  ProductsTableProps,
  ProductTableRow,
} from "@/types/components/pages/admin-products";
import type { QuickRowState } from "@/types/hooks/admin-product-changes";
import type { Disclosure } from "@/types/hooks/overlay";
import type { DropdownItem } from "@/types/components/ui/menu";
import type { BinConfirmState } from "@/types/hooks/admin-items";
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
  setNotice: (notice: BulkNotice | null) => void;
  confirm: () => void;
};

export type ProductsBinState = {
  pending: boolean;
  remove: (id: string) => void;
  /** Several: asks first. */
  ask: () => void;
  confirm: BinConfirmState;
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
export type ProductsTableInput = Pick<
  ProductsTableProps,
  "t" | "bin" | "tools" | "changes"
>;

export type ProductsTableState = {
  /** Texts and quick edits for the cells. */
  cells: Pick<ProductCellText, "products" | "status" | "quick">;
  quick: QuickRowState;
  many: Disclosure;
  list: ListParamsState;
  bulk: ProductBulkState;
  actions: ProductRowActionsState;
  density: TableDensityState;
  /** The bulk bar's buttons for this role. */
  bulkButtons: BulkAction[];
  bin: ProductsBinState;
};
