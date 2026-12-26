"use client";

import { NotificationRow } from "./NotificationRow";
import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { Popover } from "@/components/ui/popover";
import { useNotifications } from "@/hooks/admin/shell/use-notifications";
import { fill } from "@/lib/text/fill";
import type { NotificationBellProps } from "@/types/components/layout/admin-notifications";

// The bell in the top bar with the number of new notifications, and the list it opens.
export function NotificationBell({ t, today }: NotificationBellProps) {
  const { menu, anchorRef, failed, unread, items, readAll } =
    useNotifications();
  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label={unread ? fill(t.unread, { count: unread }) : t.label}
        aria-expanded={menu.open}
        aria-haspopup="dialog"
        onClick={menu.onToggle}
        className="relative flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-bg-subtle"
      >
        <AdminIcon name="bell" size={20} />
        {unread ? (
          <span
            aria-hidden="true"
            className="absolute top-0.5 right-0 min-w-5 rounded-full bg-primary px-1 text-center text-2xs leading-5 font-semibold text-on-primary tabular-nums"
          >
            {unread > 99 ? "99+" : unread}
          </span>
        ) : null}
      </button>
      <Popover
        open={menu.open}
        onClose={menu.onClose}
        anchorRef={anchorRef}
        placement="bottom-end"
        role="dialog"
        label={t.heading}
        className="flex max-h-[70dvh] w-80 max-w-[calc(100vw-1rem)] flex-col overflow-y-auto shadow-lg"
      >
        <h2 className="px-4 pt-4 pb-2 text-sm font-semibold">{t.heading}</h2>
        {failed ? <p className="px-4 pb-4 text-sm">{t.failed}</p> : null}
        {items.length ? (
          <ul className="divide-y divide-border">
            {items.map((item) => (
              <NotificationRow
                key={item.id}
                item={item}
                onOpen={menu.onClose}
                t={t}
                today={today}
              />
            ))}
          </ul>
        ) : failed ? null : (
          <p className="px-4 pb-4 text-sm text-fg-muted">{t.none}</p>
        )}
        {unread ? (
          <Button
            type="button"
            size="sm"
            variant="link"
            onClick={() => void readAll()}
            className="self-start px-4 py-3"
          >
            {t.readAll}
          </Button>
        ) : null}
      </Popover>
    </>
  );
}
