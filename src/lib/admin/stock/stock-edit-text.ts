import { uiText } from "@/lib/admin/ui-text";
import type {
  AdminStockText,
  StockEditText,
} from "@/types/components/pages/admin-stock";
import type { AdminMessages } from "@/types/forms/admin";

// What the stock editor of one product needs, not the whole dictionaries.
export function stockEditText(
  t: AdminMessages,
  tStock: AdminStockText,
): StockEditText {
  const { fields, errors } = t.productEditor;
  const { stock, stockChanged } = errors;
  return { ...tStock, fields, errors: { stock, stockChanged }, ui: uiText(t) };
}
