import { fill } from "@/lib/text/fill";
import { pageRange } from "@/lib/admin/list/parse-sort";
import type { ListSummaryProps } from "@/types/components/shared/admin-list";

const number = new Intl.NumberFormat("en-BD");

// "Showing 51–100 of 312" (plan 07 §5), announced politely when a filter changes the count.
export function ListSummary({ page, pageSize, total, t }: ListSummaryProps) {
  const { from, to } = pageRange(page, pageSize, total);
  return (
    <p role="status" className="text-sm text-fg-muted">
      {fill(t.showing, {
        from: number.format(from),
        to: number.format(to),
        total: number.format(total),
      })}
    </p>
  );
}
