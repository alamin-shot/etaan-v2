import type { ListTools } from "@/types/admin/list-tools";
import type {
  ProductCost,
  StockChange,
  StockHistory,
  StockHistoryQuery,
} from "@/types/api/admin/purchasing";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type { PurchasingText } from "@/types/forms/admin-purchasing";

export type StockHistoryTableProps = {
  list: StockHistory;
  tools: ListTools | null;
  query: StockHistoryQuery;
  admin: AdminMessages;
  t: PurchasingText["history"];
};

export type StockChangeProps = {
  row: StockChange;
  t: PurchasingText["history"];
};

export type StockCountFormProps = {
  colours: FilterOption[];
  picker: AdminMessages["picker"];
  t: PurchasingText;
  ui: AdminUiText;
};

export type AdjustStockProps = StockCountFormProps;

export type AdjustFieldsProps = {
  t: Pick<PurchasingText, "adjust" | "history">;
};

export type CountFieldProps = {
  index: number;
  name: string;
  t: PurchasingText["count"];
};

export type ProductCostProps = { productId: string; price: number };

export type ProductCostFormProps = ProductCost & {
  productId: string;
  t: PurchasingText;
  ui: AdminUiText;
};
