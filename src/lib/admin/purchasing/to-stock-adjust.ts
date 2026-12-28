import { ADJUST_REASONS } from "@/constants/admin/purchasing";
import { adjustSign } from "@/lib/admin/purchasing/adjust-sign";
import type {
  AdjustFormValues,
  StockAdjust,
} from "@/types/forms/admin-stock-adjust";

// Checked form values → the body: typed pieces become plus or minus.
export const toStockAdjust = (values: AdjustFormValues): StockAdjust => ({
  reason: ADJUST_REASONS.find((one) => one === values.reason) ?? "other",
  note: values.note,
  lines: values.lines.map(({ skuId, stock, qty }) => ({
    skuId,
    expected: stock,
    change: adjustSign(values) * Number(qty),
  })),
});
