"use client";

import { ChartDots } from "./ChartDots";
import { ChartTooltip } from "./ChartTooltip";
import { useChartCursor } from "@/hooks/admin/overview/use-chart-cursor";
import type { ChartCursorProps } from "@/types/components/shared/admin-chart";

// The read-out over the plot: one invisible column per day (no measuring), a line, two dots and a
// tooltip. Keyboard and screen readers use the range input: arrow keys move day by day.
export function ChartCursor({ points, label, legend }: ChartCursorProps) {
  const cursor = useChartCursor(points.length);
  const current = points[cursor.value];
  if (!current) return null;
  const shown = cursor.active !== null;
  return (
    <div
      onPointerLeave={cursor.onLeave}
      className="absolute inset-0 flex rounded-control outline-offset-4 outline-focus has-[:focus-visible]:outline-2"
    >
      <input
        type="range"
        min={0}
        max={points.length - 1}
        value={cursor.value}
        onChange={cursor.onChange}
        onFocus={cursor.onFocus}
        onBlur={cursor.onBlur}
        aria-label={label}
        aria-valuetext={`${current.dateText}: ${legend.current} ${current.currentText}, ${legend.previous} ${current.previousText}`}
        className="sr-only"
      />
      {points.map((point, index) => (
        <div
          key={point.date}
          onPointerEnter={() => cursor.show(index)}
          className="relative flex-1"
        >
          {shown && index === cursor.value ? (
            <ChartTooltip
              point={point}
              legend={legend}
              side={index < points.length / 2 ? "end" : "start"}
            />
          ) : null}
        </div>
      ))}
      {/* A single day has no line to draw, so its dots always show. */}
      {shown || points.length === 1 ? <ChartDots point={current} /> : null}
    </div>
  );
}
