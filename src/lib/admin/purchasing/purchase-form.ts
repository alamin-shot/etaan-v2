import type { Purchase, PurchaseWrite } from "@/types/api/admin/purchasing";
import type {
  PurchaseFormValues,
  SkuLine,
} from "@/types/forms/admin-purchasing";

export const emptyPurchase = (
  today: string,
  supplierId = "",
): PurchaseFormValues => ({
  supplierId,
  date: today,
  extraCost: null,
  note: "",
  lines: [],
});

export const toPurchaseForm = (saved: Purchase): PurchaseFormValues => ({
  supplierId: saved.supplier.id,
  date: saved.date,
  extraCost: saved.extraCost || null,
  note: saved.note,
  lines: saved.lines.map(({ qty, ...line }) => ({
    ...line,
    stock: 0,
    qty: String(qty),
  })),
});

// Checked values → the body (amounts and pieces are set by then).
export const toPurchaseWrite = ({
  lines,
  extraCost,
  ...values
}: PurchaseFormValues): PurchaseWrite => ({
  ...values,
  extraCost: extraCost ?? 0,
  lines: lines.map(({ skuId, qty, cost }) => ({
    skuId,
    qty: Number(qty),
    cost: cost ?? 0,
  })),
});

// Pieces and money so far, while staff type.
export function purchaseSum(
  lines: readonly Pick<SkuLine, "qty" | "cost">[],
  extraCost: number | null,
) {
  const pieces = lines.map(({ qty }) => Number(qty) || 0);
  return {
    count: pieces.reduce((sum, one) => sum + one, 0),
    total: lines.reduce(
      (sum, { cost }, index) => sum + (cost ?? 0) * (pieces[index] ?? 0),
      extraCost ?? 0,
    ),
  };
}
