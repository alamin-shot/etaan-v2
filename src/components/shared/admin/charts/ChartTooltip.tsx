import { cn } from "@/lib/cn";
import type { ChartTooltipProps } from "@/types/components/shared/admin-chart";

// The day under the pointer: a thin line and a small card. Values first, series names after.
export function ChartTooltip({ point, legend, side }: ChartTooltipProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <span className="absolute inset-y-0 start-1/2 w-px bg-border-strong" />
      <div
        className={cn(
          "absolute top-1 z-(--z-sticky) flex w-max flex-col gap-0.5 rounded-control border border-border bg-bg px-3 py-2 text-xs text-fg-muted shadow-lg",
          side === "end" ? "start-1/2 ms-3" : "end-1/2 me-3",
        )}
      >
        <span className="font-semibold text-fg">{point.dateText}</span>
        <span>
          <strong className="text-fg tabular-nums">{point.currentText}</strong>{" "}
          {legend.current}
        </span>
        <span>
          <strong className="text-fg tabular-nums">{point.previousText}</strong>{" "}
          {legend.previous}
        </span>
      </div>
    </div>
  );
}
