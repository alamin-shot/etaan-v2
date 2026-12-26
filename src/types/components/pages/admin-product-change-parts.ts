import type { ReactNode } from "react";

import type { QuickAddSetup } from "@/types/admin/quick-add";
import type {
  ChangePreview,
  ProductChangesText,
} from "@/types/admin/product-changes";
import type { ProductOptions } from "@/types/api/admin/products";
import type {
  AdminProductsText,
  ProductsTableProps,
  ProductTableRow,
} from "@/types/components/pages/admin-products";
import type { StockEditText } from "@/types/components/pages/admin-stock";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type {
  ProductChangeState,
  QuickRowState,
} from "@/types/hooks/admin-product-changes";
import type { Disclosure } from "@/types/hooks/overlay";

// Quick edits and changes to many products (plan 26 D).
export type ProductChangeSetup = {
  /** This role may change many at once. */
  many: boolean;
  seasons: FilterOption[];
  collections: FilterOption[];
  addCollection: QuickAddSetup | null;
  colours: ProductOptions["colours"];
  stock: StockEditText;
  t: ProductChangesText;
};

/** The dialogs behind the list: one row's price or stock, or many products. */
export type ProductChangeDialogsProps = Pick<
  ProductsTableProps,
  "categories" | "t"
> & {
  setup: ProductChangeSetup;
  quick: QuickRowState;
  many: Disclosure;
  ids: readonly string[];
  onSaved: () => void;
};

export type ProductChangeDialogProps = Omit<
  ProductChangeDialogsProps,
  "quick" | "categories"
>;

export type ChangeFieldsProps = Pick<
  ProductChangeSetup,
  "seasons" | "collections" | "addCollection" | "t"
> &
  Pick<ProductChangeState, "kind" | "unit" | "onCollection"> & {
    ids: readonly string[];
  };

export type ChangePreviewProps = {
  preview: ChangePreview;
  t: ProductChangesText;
};

export type PreviewPriceProps = {
  prices: ChangePreview["items"][number]["now"];
};

export type QuickEditDialogProps = Pick<
  ProductChangeDialogsProps,
  "categories" | "t" | "setup"
> & { row: ProductTableRow; onClose: () => void };

/** A value in the list that opens its editor. */
export type QuickCellProps = {
  label: string;
  onOpen: () => void;
  children: ReactNode;
};

export type ProductQuick = {
  /** This role may change stock. */
  stock: boolean;
  open: QuickRowState["open"];
  t: ProductChangesText["quick"];
};

export type ProductCellProps = {
  row: ProductTableRow;
  quick?: ProductQuick;
};

export type ProductStockCellProps = ProductCellProps & { t: AdminProductsText };
