import { formatMoney } from "@/lib/money/format-money";
import type { PreviewPriceProps } from "@/types/components/pages/admin-product-change-parts";

// "৳1,350", with the old price struck through; a tick when it isn't about prices.
export function PreviewPrice({ prices }: PreviewPriceProps) {
  if (!prices) return <>✓</>;
  return (
    <span className="flex flex-col items-end tabular-nums">
      {formatMoney(prices.price.amount)}
      {prices.compareAtPrice ? (
        <s className="text-xs font-normal text-fg-muted">
          {formatMoney(prices.compareAtPrice.amount)}
        </s>
      ) : null}
    </span>
  );
}
