import type { AreaChartProps } from "@/types/components/shared/admin-chart";

// Solid amber = this period, dashed grey = the previous one: told apart by line style, not colour.
export function ChartLegend({ legend }: Pick<AreaChartProps, "legend">) {
  return (
    <figcaption className="flex flex-wrap gap-4 text-xs text-fg-muted">
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className="h-0.5 w-4 bg-accent" />
        {legend.current}
      </span>
      <span className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="w-4 border-t-2 border-dashed border-fg-muted"
        />
        {legend.previous}
      </span>
    </figcaption>
  );
}
