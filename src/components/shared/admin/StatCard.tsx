import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { formatKpiValue, kpiDelta } from "@/lib/admin/format-kpi";
import { fill } from "@/lib/text/fill";
import type { StatCardProps } from "@/types/components/shared/admin";

const TONE = { up: "text-success", down: "text-danger", flat: "text-fg-muted" };
const ARROW = { up: "↑", down: "↓", flat: "→" };

// One KPI (plan 16 §6): label, value in tabular numbers, change vs the previous period.
export function StatCard({ label, kpi, t }: StatCardProps) {
  const delta = kpiDelta(kpi, t);
  return (
    <Card padding="md" className="flex flex-col gap-1">
      <h3 className="text-sm text-fg-muted">{label}</h3>
      <p className="text-2xl font-semibold tabular-nums">
        {formatKpiValue(kpi)}
      </p>
      {kpi.count !== undefined && (
        <p className="text-sm text-fg-muted tabular-nums">
          {fill(t.codDueOrders, { count: kpi.count })}
        </p>
      )}
      <p className={cn("text-sm", TONE[delta.direction])}>
        <span aria-hidden="true">{ARROW[delta.direction]} </span>
        {delta.text}
      </p>
    </Card>
  );
}
