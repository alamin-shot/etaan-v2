import { formatDateTime } from "@/lib/date/format-date-time";
import { fill } from "@/lib/text/fill";
import type { AuditTimelineProps } from "@/types/components/shared/admin";

// Audit entries, newest first (D-150): "who did what to which item" and when (Bangladesh time).
export function AuditTimeline({ entries, t }: AuditTimelineProps) {
  if (entries.length === 0) {
    return <p className="text-sm text-fg-muted">{t.overview.emptyData}</p>;
  }
  return (
    <ol className="flex flex-col divide-y divide-border">
      {entries.map((entry) => (
        <li key={entry.id} className="flex flex-col gap-0.5 py-3">
          <p className="text-sm">
            {fill(t.overview.activityLine, {
              name: entry.actor.name,
              action: t.overview.activityAction[entry.action],
              entity: entry.entity.label,
            })}
          </p>
          <p className="text-xs text-fg-muted">
            {t.roles[entry.actor.role]} ·{" "}
            <time dateTime={entry.at}>{formatDateTime(entry.at)}</time>
          </p>
        </li>
      ))}
    </ol>
  );
}
