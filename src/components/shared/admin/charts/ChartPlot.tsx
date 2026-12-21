import type { ChartPlotProps } from "@/types/components/shared/admin-chart";

// Grid lines, the fading fill and the two lines. The 100 × 100 box stretches to the card; strokes
// keep their width (non-scaling-stroke). Gradient colours: `.chart-fade` in styles/admin.css.
export function ChartPlot({ yTicks, paths }: ChartPlotProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="size-full"
    >
      <defs>
        <linearGradient
          id="chart-fade"
          x1="0"
          x2="0"
          y1="0"
          y2="1"
          className="chart-fade"
        >
          <stop offset="0" />
          <stop offset="1" />
        </linearGradient>
      </defs>
      {yTicks.map((tick) => (
        <line
          key={tick.at}
          x2={100}
          y1={tick.at}
          y2={tick.at}
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
          className="stroke-border"
        />
      ))}
      <path d={paths.area} fill="url(#chart-fade)" />
      <path
        d={paths.previous}
        fill="none"
        strokeWidth={2}
        strokeDasharray="6 4"
        vectorEffect="non-scaling-stroke"
        className="stroke-fg-muted"
      />
      <path
        d={paths.current}
        fill="none"
        strokeWidth={2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-accent"
      />
    </svg>
  );
}
