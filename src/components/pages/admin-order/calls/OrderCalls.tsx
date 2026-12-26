import { OrderCallForm } from "./OrderCallForm";
import { Panel } from "@/components/shared/admin";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import { uiText } from "@/lib/admin/ui-text";
import { formatFullTime } from "@/lib/date/format-full-time";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { OrderCallsProps } from "@/types/components/pages/admin-order-panels";

// Every try to reach the customer, newest first.
export async function OrderCalls({
  order: { id, calls = [] },
  canAdd,
  canConfirm,
  admin,
}: OrderCallsProps) {
  const text = await getDictionary("adminOrderDesk");
  const t = text.calls;
  return (
    <Panel id="order-calls" title={t.heading}>
      <div className="flex flex-col items-start gap-4 p-5 text-sm">
        {calls.length ? (
          <ul className="flex flex-col gap-3">
            {calls.map((call) => (
              <li key={call.id}>
                <p className="font-medium">{t[call.result]}</p>
                {call.callAt ? (
                  <p>{fill(t.due, { date: formatFullTime(call.callAt) })}</p>
                ) : null}
                {call.note ? <p className="break-words">{call.note}</p> : null}
                <p className="text-xs text-fg-muted">
                  {fill(t.line, {
                    name: call.author,
                    date: formatFullTime(call.at),
                  })}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-fg-muted">{t.none}</p>
        )}
        {canAdd ? (
          <OrderCallForm
            orderId={id}
            canConfirm={canConfirm}
            calendar={calendarLabels(admin)}
            t={text}
            ui={uiText(admin)}
          />
        ) : null}
      </div>
    </Panel>
  );
}
