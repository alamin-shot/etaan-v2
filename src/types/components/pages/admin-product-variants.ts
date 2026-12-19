import type {
  ProductSaveState,
  EditorChoices,
} from "@/types/hooks/admin-product-editor";
import type { ProductEditorText } from "@/types/forms/admin-product";

export type VariantsPanelProps = {
  productId: string | null;
  choices: EditorChoices;
  readOnly: boolean;
  stockEditable: boolean;
  t: ProductEditorText;
};

export type StockCellProps = {
  productId: string | null;
  colour: EditorChoices["chosenColours"][number];
  size: string;
  index: number;
  t: ProductEditorText;
};

export type SaveAlertsProps = {
  save: Pick<ProductSaveState, "stale" | "notice" | "reload">;
  errors: (string | null | undefined)[];
  reloadLabel: string;
};
