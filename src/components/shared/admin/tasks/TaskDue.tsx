import { ShortTime } from "@/components/shared/admin/ShortTime";
import { Badge } from "@/components/ui/badge";
import { isLate } from "@/lib/admin/tasks/is-late";
import { staffTime } from "@/lib/date/staff-time";
import type { TaskDueProps } from "@/types/admin/tasks";

// Until when, and "Late" once that is over.
export function TaskDue({ task, admin, t }: TaskDueProps) {
  if (!task.dueAt) return t.noDue;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <ShortTime time={staffTime(task.dueAt, admin.today)} />
      {isLate(task) ? <Badge variant="pill-warning">{t.late}</Badge> : null}
    </span>
  );
}
