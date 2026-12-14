import { cmToInch } from "@/lib/catalog/cm-to-inch";
import { measureLetter } from "@/lib/catalog/measure-letter";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { MeasurementTableProps } from "@/types/components/shared/size-guide";

// One size in CM and INCH. The hidden line above it tells screen readers which size is now shown.
export function MeasurementTable({
  guide,
  size,
  labels,
  locale,
}: MeasurementTableProps) {
  const title = fill(labels.measurementsOf, { size: size.label });
  return (
    <div>
      <p role="status" className="sr-only">
        {title}
      </p>
      <table aria-label={title} className="w-full tabular-nums">
        <thead>
          <tr>
            <th
              scope="col"
              className="py-2 text-left font-normal caps text-fg-muted"
            >
              {labels.measurements}
            </th>
            <th scope="col" className="w-16 py-2 text-right font-bold">
              {labels.cm}
            </th>
            <th scope="col" className="w-16 py-2 text-right font-bold caps">
              {labels.inch}
            </th>
          </tr>
        </thead>
        <tbody>
          {guide.measurements.map((item, index) => {
            const cm = size.cm[index] ?? 0;
            return (
              <tr key={item.point} className="font-bold">
                <th scope="row" className="py-2 text-left">
                  {measureLetter(index)}. {item.label}
                </th>
                <td className="py-2 text-right">{formatNumber(cm, locale)}</td>
                <td className="py-2 text-right">
                  {formatNumber(cmToInch(cm), locale)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
