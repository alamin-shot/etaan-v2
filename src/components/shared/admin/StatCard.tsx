import { StatTile } from "./StatTile";
import { cn } from "@/lib/cn";
import { formatKpiValue, kpiDelta } from "@/lib/admin/format-kpi";
import { fill } from "@/lib/text/fill";
import type { StatCardProps } from "@/types/components/shared/admin";

const ARROW = { up: "↑", down: "↓", flat: "→" };
const MOOD = {
  good: "bg-success/12 text-success",
  bad: "bg-danger/12 text-danger",
  neutral: "bg-bg-subtle text-fg-muted",
};

// One KPI (plan 20): the figure and a change pill. The arrow says which way it moved, the colour
// whether that is good news. Screen readers hear the full sentence.
export function StatCard({ label, kpi, t, icon, tone }: StatCardProps) {
  const delta = kpiDelta(kpi, t);
  return (
    <StatTile label={label} value={formatKpiValue(kpi)} icon={icon} tone={tone}>
      {kpi.count === undefined ? null : (
        <p className="text-xs text-fg-muted tabular-nums">
          {fill(t.codDueOrders, { count: kpi.count })}
        </p>
      )}
      <p className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-xs text-fg-muted">
        <span className="sr-only">{delta.text}</span>
        <span
          aria-hidden="true"
          className={cn(
            "rounded-full px-2 py-0.5 font-semibold tabular-nums",
            MOOD[delta.mood],
          )}
        >
          {ARROW[delta.direction]} {delta.percent}
        </span>
        <span aria-hidden="true">{t.vsPrevious}</span>
      </p>
    </StatTile>
  );
}
