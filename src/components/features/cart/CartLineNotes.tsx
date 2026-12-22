import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { CartLineNotesProps } from "@/types/components/features/cart";

// What the customer should know about a line: it cannot be bought, fewer are left than wanted,
// few are left, or the price changed since it was added (L6: nothing changes silently).
export function CartLineNotes({ line, labels, reduced }: CartLineNotesProps) {
  if (line.status !== "ok") {
    return (
      <p className="font-medium text-danger">
        {line.status === "sold_out"
          ? labels.lineSoldOut
          : labels.lineUnavailable}
      </p>
    );
  }
  const low = line.stockStatus === "low" && line.maxQty < 10;
  return (
    <>
      {reduced ? (
        <p className="text-danger">
          {fill(labels.qtyReduced, {
            requested: formatNumber(reduced.requested),
            applied: formatNumber(reduced.applied),
          })}
        </p>
      ) : low ? (
        <p className="text-danger">
          {fill(labels.onlyLeft, { count: formatNumber(line.maxQty) })}
        </p>
      ) : null}
      {line.priceChanged ? (
        <p>
          {fill(labels.priceChanged, {
            from: formatMoney(line.priceChanged.from.amount),
            to: formatMoney(line.unitPrice.amount),
          })}
        </p>
      ) : null}
    </>
  );
}
