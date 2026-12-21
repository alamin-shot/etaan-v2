import type {
  MeterBarProps,
  MeterTone,
} from "@/types/components/shared/admin-panel";

const FILL: Record<MeterTone, string> = {
  accent: "fill-primary",
  warning: "fill-warning",
  danger: "fill-danger",
};

// A thin bar next to a number (top products, stock left). Decorative: the number says it all.
// SVG, because its width is an attribute and needs no inline style (§9.3).
export function MeterBar({ percent, tone = "accent" }: MeterBarProps) {
  const width = Math.min(100, Math.max(0, percent));
  return (
    <svg aria-hidden="true" className="h-1.5 w-full rounded-full bg-border">
      <rect width={`${width}%`} height="100%" rx={3} className={FILL[tone]} />
    </svg>
  );
}
