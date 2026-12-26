import { TextField } from "@/components/shared/form";
import { fill } from "@/lib/text/fill";
import type { SizeTableProps } from "@/types/components/pages/admin-content";

// One row per size, one number per measurement.
export function SizeTable({ guide, t }: SizeTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-start">
            <th scope="col" className="py-2 pe-4 text-start font-medium">
              {t.size}
            </th>
            {guide.measurements.map(({ point, label }) => (
              <th
                key={point}
                scope="col"
                className="min-w-24 px-1 py-2 text-start font-medium"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guide.sizes.map(({ code, label }, row) => (
            <tr key={code}>
              <th scope="row" className="py-1 pe-4 text-start font-medium">
                {label}
              </th>
              {guide.measurements.map(({ point, label: what }, column) => (
                <td key={point} className="px-1 py-1 align-top">
                  <TextField
                    name={`sizes.${row}.cm.${column}.value`}
                    label={fill(t.cell, { point: what, size: label })}
                    hideLabel
                    inputMode="decimal"
                    autoComplete="off"
                    maxLength={5}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
