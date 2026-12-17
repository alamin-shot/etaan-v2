import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { formatIsoDate } from "@/lib/date/format-date";
import { formatMoney } from "@/lib/money/format-money";
import type { ChartTableProps } from "@/types/components/shared/admin";

const toTaka = (poisha: number) => formatMoney(Math.round(poisha / 100) * 100);

// The chart's numbers as a table for screen readers (plan 16 §6); hidden on screen.
export function ChartTable({ points, t }: ChartTableProps) {
  return (
    <VisuallyHidden>
      <table>
        <caption>{t.revenueTable}</caption>
        <thead>
          <tr>
            <th scope="col">{t.revenueDate}</th>
            <th scope="col">{t.revenueThis}</th>
            <th scope="col">{t.revenuePrevious}</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.date}>
              <th scope="row">
                {formatIsoDate(point.date, { day: "numeric", month: "short" })}
              </th>
              <td>{toTaka(point.value)}</td>
              <td>{toTaka(point.previous)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </VisuallyHidden>
  );
}
