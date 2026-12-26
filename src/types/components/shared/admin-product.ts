import type { ReactNode } from "react";

import type { AdminProductRow } from "@/types/api/admin/products";
import type { ListTexts } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type { SkuLine } from "@/types/forms/admin-purchasing";
import type { ProductEditorText } from "@/types/forms/admin-product";

// Product pieces used by the products list, the product editor and the stock page.
export type ProductThumbProps = {
  row: { image: { src: string } | null; eager: boolean };
};

export type StockTextProps = {
  stock: AdminProductRow["stock"];
  t: Pick<AdminMessages["products"], "stock">;
};

export type ProductNameCellProps = {
  row: Pick<AdminProductRow, "id" | "name" | "slug" | "skuCount">;
  t: Pick<AdminMessages["products"], "skus">;
};

export type SkuGridProps = {
  productId: string | null;
  colours: FilterOption[];
  sizes: string[];
  /** Where a saved SKU's stock sits in the form (-1: new, not saved yet). */
  stockIndex: (colour: string, size: string) => number;
  t: Pick<ProductEditorText, "fields">;
};

export type ProductPickerProps = {
  /** Ids already in the list: they aren't offered again. */
  chosen: readonly string[];
  onPick: (row: AdminProductRow) => void;
  t: AdminMessages["picker"];
};

/** One colour and size, as staff picked it. */
export type SkuChoice = {
  skuId: string;
  productId: string;
  name: string;
  /** "White · M" */
  options: string;
  image: string | null;
  /** The price today, in poisha. */
  price: number;
  stock: number;
};

export type SkuPickerProps = {
  /** SKUs already in the list. */
  chosen: readonly string[];
  /** The shop's colour names. */
  colours: FilterOption[];
  /** Sold-out ones can be picked too (counting stock, buying). */
  allowEmpty?: boolean;
  onPick: (choice: SkuChoice) => void;
  /** With it: "Add all sizes" of the open product. */
  onPickAll?: (choices: SkuChoice[]) => void;
  t: AdminMessages["picker"];
};

export type SkuLinesProps = Pick<SkuPickerProps, "colours"> & {
  picker: SkuPickerProps["t"];
  t: { none: string; remove: string };
  /** The fields of one line; `name` = "Linen shirt, White · M". */
  children: (line: SkuLine, index: number, name: string) => ReactNode;
};

export type StockCellProps = {
  productId: string | null;
  colour: FilterOption;
  size: string;
  index: number;
  t: SkuGridProps["t"];
};

/** The `products` list of a form: search on top, the chosen ones below in order. */
export type PickedProductsProps = {
  title: string;
  hint: string;
  none: string;
  list: ListTexts;
  picker: ProductPickerProps["t"];
};
