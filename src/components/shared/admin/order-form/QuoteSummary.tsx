import { OrderTotals } from "@/components/features/orders/OrderTotals";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { QuoteSummaryProps } from "@/types/components/pages/admin-order-desk";

// The total from the backend; the last one stays, greyed, while a new one is on its way.
export function QuoteSummary({
  quote,
  status,
  retry,
  t: { quote: t },
  tOrders,
}: QuoteSummaryProps) {
  const line = {
    empty: t.waiting,
    busy: t.busy,
    failed: t.failed,
    ready: "",
  }[status];
  return (
    <div className="flex flex-col gap-3">
      {quote ? (
        <div className={cn(status !== "ready" && "opacity-60")}>
          <OrderTotals pricing={quote.pricing} t={tOrders} />
        </div>
      ) : null}
      <p role="status" className="text-sm text-fg-muted">
        {line}
      </p>
      {status === "failed" ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="self-start"
          onClick={retry}
        >
          {t.retry}
        </Button>
      ) : null}
    </div>
  );
}
