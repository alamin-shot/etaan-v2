import type { ChartDotsProps } from "@/types/components/shared/admin-chart";

// The day's two values on their lines, each with a ring in the card's colour.
export function ChartDots({ point }: ChartDotsProps) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full overflow-visible stroke-bg stroke-2"
    >
      <circle
        cx={`${point.x}%`}
        cy={`${point.yPrevious}%`}
        r={5}
        className="fill-fg-muted"
      />
      <circle
        cx={`${point.x}%`}
        cy={`${point.y}%`}
        r={5}
        className="fill-accent"
      />
    </svg>
  );
}
