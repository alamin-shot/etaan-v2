import { Avatar } from "@/components/ui/avatar";
import { auditLine } from "@/lib/admin/audit-line";
import { formatDateTime } from "@/lib/date/format-date-time";
import { formatTimeAgo } from "@/lib/date/format-time-ago";
import type { AuditTimelineProps } from "@/types/components/shared/admin";

// Audit entries, newest first (D-150): who did what, and how long ago (the exact Bangladesh time
// shows on hover and is read out).
export function AuditTimeline({ entries, t }: AuditTimelineProps) {
  if (entries.length === 0) {
    return <p className="p-5 text-sm text-fg-muted">{t.overview.emptyData}</p>;
  }
  return (
    <ol className="flex flex-col divide-y divide-border">
      {entries.map((entry) => (
        <li key={entry.id} className="flex items-center gap-3 px-5 py-3">
          <Avatar name={entry.actor.name} />
          <div className="min-w-0 flex-1">
            <p className="text-sm">{auditLine(entry, t)}</p>
            <p className="text-xs text-fg-muted">
              {t.roles[entry.actor.role]} ·{" "}
              <time dateTime={entry.at} title={formatDateTime(entry.at)}>
                {formatTimeAgo(entry.at)}
              </time>
              <span className="sr-only">, {formatDateTime(entry.at)}</span>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
