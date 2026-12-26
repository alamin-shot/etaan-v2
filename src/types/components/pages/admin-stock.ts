import type {
  AdminProductList,
  ProductOptions,
  StockQuery,
} from "@/types/api/admin/products";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { SkuGridProps } from "@/types/components/shared/admin-product";
import type { AdminMessages } from "@/types/forms/admin";
import type { ProductEditorText } from "@/types/forms/admin-product";
import type { Messages } from "@/types/i18n/messages";
import type { RawSearchParams } from "@/types/params/listing";

export type AdminStockText = Messages["adminStock"];

export type StockViewProps = { searchParams: Promise<RawSearchParams> };

export type StockTableProps = {
  list: Omit<AdminProductList, "summary">;
  query: StockQuery;
  /** The shop's colours; null: this role may not change stock. */
  colours: ProductOptions["colours"] | null;
  t: AdminMessages;
  tStock: AdminStockText;
};

export type StockEditText = AdminStockText & {
  fields: SkuGridProps["t"]["fields"];
  errors: Pick<ProductEditorText["errors"], "stock" | "stockChanged">;
  ui: AdminUiText;
};

export type StockButtonProps = {
  product: { id: string; name: string };
  colours: ProductOptions["colours"];
  t: StockEditText;
};

export type StockDrawerProps = StockButtonProps & {
  open: boolean;
  onClose: () => void;
};
