import { AdminIcon } from "./AdminIcon";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { formatKpiValue, kpiDelta } from "@/lib/admin/format-kpi";
import { fill } from "@/lib/text/fill";
import type { StatCardProps } from "@/types/components/shared/admin";

const TREND = {
  up: { arrow: "↑", className: "bg-success/12 text-success" },
  down: { arrow: "↓", className: "bg-danger/12 text-danger" },
  flat: { arrow: "→", className: "bg-bg-subtle text-fg-muted" },
};

// One KPI (plan 20): caption, large number, change pill, and an icon tile in the KPI's own colour
// with a steady glow (styles/admin-stat-card.css). Screen readers hear the full sentence.
export function StatCard({ label, kpi, t, icon, tone }: StatCardProps) {
  const delta = kpiDelta(kpi, t);
  const trend = TREND[delta.direction];
  return (
    <Card
      variant="outlined"
      padding="none"
      className={`stat-card stat-card-${tone} flex h-full flex-col gap-1 p-5`}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-xs font-medium tracking-wide text-fg-muted uppercase">
          {label}
        </h2>
        <span className="stat-card-icon flex size-10 shrink-0 items-center justify-center rounded-control">
          <AdminIcon name={icon} size={20} />
        </span>
      </div>
      <p className="text-2xl font-bold tabular-nums">{formatKpiValue(kpi)}</p>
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
            trend.className,
          )}
        >
          {trend.arrow} {delta.percent}
        </span>
        <span aria-hidden="true">{t.vsPrevious}</span>
      </p>
    </Card>
  );
}
