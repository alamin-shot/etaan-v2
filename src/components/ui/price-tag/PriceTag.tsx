import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money/format-money";
import type { PriceTagProps } from "@/types/components/ui/price-tag";

// Formats poisha as whole Taka, "৳1,250" (D-197, D-238). Sale = current price in the sale colour + struck earlier price.
export function PriceTag({
  amount,
  compareAt,
  variant = "default",
  srLabels,
  className,
}: PriceTagProps) {
  const onSale = compareAt !== undefined && compareAt > amount;
  const isSale = variant === "sale" || onSale;

  return (
    <p
      className={cn(
        "inline-flex flex-wrap items-baseline gap-x-2 font-medium tabular-nums",
        variant === "large" ? "text-lg" : "text-sm",
        className,
      )}
    >
      <span className={cn(isSale && "text-sale")}>
        {onSale && srLabels ? (
          <VisuallyHidden>{srLabels.current} </VisuallyHidden>
        ) : null}
        {formatMoney(amount)}
      </span>
      {onSale ? (
        <s className="text-[0.85em] font-normal text-fg-muted">
          {srLabels ? (
            <VisuallyHidden>{srLabels.original} </VisuallyHidden>
          ) : null}
          {formatMoney(compareAt)}
        </s>
      ) : null}
    </p>
  );
}
