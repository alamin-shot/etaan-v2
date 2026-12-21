import { formatNumber } from "@/lib/text/format-number";
import { fill } from "@/lib/text/fill";
import { pageRange } from "@/lib/admin/list/parse-sort";
import type { ListSummaryProps } from "@/types/components/shared/admin-list";

// "Showing 51–100 of 312" (plan 07 §5), announced politely when a filter changes the count.
export function ListSummary({ page, pageSize, total, t }: ListSummaryProps) {
  const { from, to } = pageRange(page, pageSize, total);
  return (
    <p role="status" className="text-sm text-fg-muted">
      {fill(t.showing, {
        from: formatNumber(from),
        to: formatNumber(to),
        total: formatNumber(total),
      })}
    </p>
  );
}
