import type { AdminOrder } from "@/types/api/admin/orders";
import type { Returnable } from "@/types/api/admin/returns";
import type { ReturnLineChoice } from "@/types/components/pages/admin-order-returns";
import type { ReturnFormValues } from "@/types/forms/admin-return";

// The order's lines that may still come back, with how many.
export const returnLines = (
  order: Pick<AdminOrder, "lines">,
  returnable: Returnable,
): ReturnLineChoice[] =>
  returnable.lines.flatMap(({ lineId, qty, exchangeOnly }) => {
    const line = order.lines.find(({ id, skuId }) => (id ?? skuId) === lineId);
    if (!line || qty === 0) return [];
    const { product, colour, size, skuId } = line;
    return [{ lineId, qty, exchangeOnly, product, colour, size, skuId }];
  });

export const emptyReturnForm = (
  lines: readonly ReturnLineChoice[],
): ReturnFormValues => ({
  kind: "return",
  note: "",
  lines: lines.map(({ lineId }) => ({
    lineId,
    picked: false,
    qty: "1",
    reason: "",
    newSkuId: "",
  })),
});

// Ticked lines → the body. A sale item only counts in an exchange.
export const toReturnCreate = (
  orderId: string,
  { kind, note, lines }: ReturnFormValues,
) => ({
  orderId,
  kind,
  note,
  lines: lines.flatMap(({ lineId, picked, qty, reason, newSkuId }) =>
    picked && reason
      ? [
          {
            lineId,
            qty: Number(qty),
            reason,
            ...(kind === "exchange" ? { newSkuId } : {}),
          },
        ]
      : [],
  ),
});
