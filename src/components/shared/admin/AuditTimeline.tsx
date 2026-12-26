import { ShortTime } from "./ShortTime";
import { Avatar } from "@/components/ui/avatar";
import { roleName } from "@/lib/admin/roles/role-name";
import { auditLine } from "@/lib/admin/audit-line";
import { formatTimeAgo } from "@/lib/date/format-time-ago";
import { staffTime } from "@/lib/date/staff-time";
import type { AuditTimelineProps } from "@/types/components/shared/admin";

// Audit entries, newest first (D-150): who did what, and how long ago (the exact Bangladesh time
// shows on hover and is read out).
export function AuditTimeline({ entries, empty, t }: AuditTimelineProps) {
  if (entries.length === 0) {
    return <p className="p-5 text-sm text-fg-muted">{empty}</p>;
  }
  return (
    <ol className="flex flex-col divide-y divide-border">
      {entries.map((entry) => (
        <li key={entry.id} className="flex items-center gap-3 px-5 py-3">
          <Avatar name={entry.actor.name} />
          <div className="min-w-0 flex-1">
            <p className="text-sm">{auditLine(entry, t)}</p>
            <p className="text-xs text-fg-muted">
              {roleName(entry.actor, t.roles)} ·{" "}
              <ShortTime
                time={{
                  ...staffTime(entry.at, t.today),
                  short: formatTimeAgo(entry.at),
                }}
              />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
