import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import { getOrderCounts } from "@/services/admin/order-counts";
import type { AdminTextProps } from "@/types/components/layout/admin";

// How many orders wait for staff (D-282 Q14). Without an answer there is simply no count.
export async function OrdersToConfirmCount({ t }: AdminTextProps) {
  const counts = await getOrderCounts();
  if (!counts.ok || counts.data.toConfirm === 0) return null;
  const count = formatNumber(counts.data.toConfirm);
  return (
    <span className="rounded-full bg-primary px-2 py-0.5 text-2xs font-semibold text-on-primary tabular-nums">
      <span aria-hidden="true">{count}</span>
      <span className="sr-only">
        {fill(t.shell.ordersToConfirm, { count })}
      </span>
    </span>
  );
}
