import { RowLink } from "@/components/shared/admin";
import { reportsHref } from "@/lib/admin/reports/reports-href";
import { fill } from "@/lib/text/fill";
import type { StockReportNoteProps } from "@/types/components/pages/admin-reports";

// What the numbers mean, products without a cost, and the way back from one product.
export function StockReportNote({ report, period, t }: StockReportNoteProps) {
  const { unknownCost = 0 } = report.totals;
  return (
    <div className="flex flex-col gap-1 text-sm text-fg-muted">
      <p>
        {t.stock.note}{" "}
        {unknownCost > 0 ? fill(t.stock.noCost, { count: unknownCost }) : null}
      </p>
      {period.product ? (
        <p>
          <RowLink href={reportsHref({ ...period, product: undefined })}>
            {t.stock.all}
          </RowLink>
        </p>
      ) : null}
    </div>
  );
}
