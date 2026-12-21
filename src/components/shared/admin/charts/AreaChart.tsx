import { ChartCursor } from "./ChartCursor";
import { ChartLegend } from "./ChartLegend";
import { ChartPlot } from "./ChartPlot";
import { chartModel } from "@/lib/admin/charts/chart-model";
import type { AreaChartProps } from "@/types/components/shared/admin-chart";

const axis = "overflow-visible fill-fg-muted text-xs tabular-nums";

// Daily revenue, this period (filled) vs the previous one (dashed), drawn on the server (D-253).
// Only the read-out under the pointer is a client leaf; ChartTable carries every number.
export function AreaChart({ points, label, legend }: AreaChartProps) {
  const model = chartModel(points);
  return (
    <figure className="flex flex-col gap-3">
      <div className="grid grid-cols-[2.75rem_1fr] gap-x-2">
        <svg aria-hidden="true" className={`${axis} h-64 w-full`}>
          {model.yTicks.map((tick) => (
            <text
              key={tick.at}
              x="100%"
              y={`${tick.at}%`}
              textAnchor="end"
              dominantBaseline="middle"
            >
              {tick.text}
            </text>
          ))}
        </svg>
        <div className="relative h-64 min-w-0">
          <ChartPlot yTicks={model.yTicks} paths={model.paths} />
          <ChartCursor points={model.points} label={label} legend={legend} />
        </div>
        <svg aria-hidden="true" className={`${axis} col-start-2 h-6 w-full`}>
          {model.xTicks.map((tick) => (
            <text key={tick.at} x={`${tick.at}%`} y="70%" textAnchor="middle">
              {tick.text}
            </text>
          ))}
        </svg>
      </div>
      <ChartLegend legend={legend} />
    </figure>
  );
}
