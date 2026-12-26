import Link from "next/link";

import { ShortTime } from "@/components/shared/admin/ShortTime";
import { notificationHref } from "@/lib/admin/notification-href";
import { staffTime } from "@/lib/date/staff-time";
import { fill } from "@/lib/text/fill";
import type { NotificationRowProps } from "@/types/components/layout/admin-notifications";

// One line: what happened, when, and a word when it is new.
export function NotificationRow(props: NotificationRowProps) {
  const { item, onOpen, t, today } = props;
  return (
    <li>
      <Link
        href={notificationHref(item)}
        prefetch={false}
        onClick={onOpen}
        className="flex flex-col gap-0.5 px-4 py-3 text-sm outline-offset-[-2px] hover:bg-bg-subtle"
      >
        <span className={item.unread ? "font-semibold" : undefined}>
          {fill(t.kind[item.kind], { label: item.label })}
        </span>
        <span className="flex gap-2 text-xs text-fg-muted">
          <ShortTime time={staffTime(item.at, today)} />
          {item.unread ? (
            <span className="font-medium text-accent">{t.isNew}</span>
          ) : null}
        </span>
      </Link>
    </li>
  );
}
