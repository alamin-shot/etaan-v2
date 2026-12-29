import Link from "next/link";

import { ChangeList } from "./ChangeList";
import { ShortTime } from "@/components/shared/admin";
import { Avatar } from "@/components/ui/avatar";
import { roleName } from "@/lib/admin/roles/role-name";
import { entityHref } from "@/lib/admin/activity/entity-href";
import { auditLine } from "@/lib/admin/audit-line";
import { staffTime } from "@/lib/date/staff-time";
import type { ActivityEntryProps } from "@/types/components/pages/admin-activity";

// One change: who did what (a link to the item), when, and the values before and after.
export function ActivityEntry({ entry, t, tActivity }: ActivityEntryProps) {
  const href = entityHref(entry);
  const line = auditLine(entry, t);
  return (
    <li className="flex gap-3 px-5 py-4 text-sm">
      <Avatar name={entry.actor.name} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="break-words">
          {href ? (
            <Link
              href={href}
              prefetch={false}
              className="underline-offset-4 hover:underline focus-visible:underline"
            >
              {line}
            </Link>
          ) : (
            line
          )}
        </p>
        <p className="text-xs text-fg-muted">
          {roleName(entry.actor, t.roles)} ·{" "}
          <ShortTime time={staffTime(entry.at, t.today)} />
        </p>
        <ChangeList
          kind={entry.entity.type}
          changes={entry.changes}
          t={tActivity}
        />
      </div>
    </li>
  );
}
