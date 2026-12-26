import { SignOutOthers } from "./forms/SignOutOthers";
import { Panel, ShortTime } from "@/components/shared/admin";
import { Badge } from "@/components/ui/badge";
import { staffTime } from "@/lib/date/staff-time";
import type { DevicesProps } from "@/types/components/pages/admin-account";

// Where this person is signed in.
export function Devices({ sessions, today, t, ui }: DevicesProps) {
  const d = t.devices;
  return (
    <Panel id="account-devices" title={d.title} description={d.intro}>
      <ul className="divide-y divide-border px-5 text-sm">
        {sessions.map(({ id, device, lastSeenAt, current }) => (
          <li key={id} className="flex flex-wrap items-center gap-3 py-3">
            <span className="me-auto font-semibold break-words">{device}</span>
            {current ? (
              <Badge variant="pill-success">{d.this}</Badge>
            ) : (
              <span className="text-fg-muted">
                <ShortTime time={staffTime(lastSeenAt, today)} />
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="p-5 text-sm">
        {sessions.length > 1 ? <SignOutOthers t={t} ui={ui} /> : d.only}
      </div>
    </Panel>
  );
}
