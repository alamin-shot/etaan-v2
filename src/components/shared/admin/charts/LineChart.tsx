import { scaleLinear } from "d3-scale";
import { line } from "d3-shape";

import type { LineChartProps } from "@/types/components/shared/admin";

const WIDTH = 640;
const HEIGHT = 220;
const PAD = 8;

// Revenue line, this period vs the previous one (D-164): our own SVG, built on the server with
// d3-scale + d3-shape, so the browser gets no chart code. ChartTable carries the numbers.
export function LineChart({ points, label, legend }: LineChartProps) {
  const top = Math.max(1, ...points.flatMap((p) => [p.value, p.previous]));
  const x = scaleLinear()
    .domain([0, Math.max(1, points.length - 1)])
    .range([PAD, WIDTH - PAD]);
  const y = scaleLinear()
    .domain([0, top])
    .nice()
    .range([HEIGHT - PAD, PAD]);
  const path = (key: "value" | "previous") =>
    line<(typeof points)[number]>()
      .x((_, index) => x(index))
      .y((point) => y(point[key]))(points) ?? "";
  return (
    <figure className="flex flex-col gap-2">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={label}
        className="h-56 w-full"
        preserveAspectRatio="none"
      >
        {y.ticks(4).map((tick) => (
          <line
            key={tick}
            x1={0}
            x2={WIDTH}
            y1={y(tick)}
            y2={y(tick)}
            className="stroke-border"
          />
        ))}
        <path
          d={path("previous")}
          fill="none"
          strokeWidth={2}
          strokeDasharray="6 4"
          className="stroke-fg-muted"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={path("value")}
          fill="none"
          strokeWidth={2.5}
          className="stroke-focus"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <figcaption className="flex gap-4 text-sm text-fg-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-0.5 w-4 bg-focus" />
          {legend.current}
        </span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-0 w-4 border-t-2 border-dashed border-fg-muted"
          />
          {legend.previous}
        </span>
      </figcaption>
    </figure>
  );
}
