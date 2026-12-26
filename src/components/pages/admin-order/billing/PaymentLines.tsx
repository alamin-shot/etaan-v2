import { ReversePayment } from "./ReversePayment";
import { Amount } from "@/components/shared/admin";
import { formatFullTime } from "@/lib/date/format-full-time";
import { fill } from "@/lib/text/fill";
import type { PaymentLinesProps } from "@/types/components/pages/admin-order-billing";

// Every amount, newest first. Nothing is ever deleted: a mistake gets an opposite line.
export function PaymentLines({
  payments,
  canReverse,
  ...action
}: PaymentLinesProps) {
  const o = action.t.order;
  if (!payments.length)
    return <p className="text-sm text-fg-muted">{o.none}</p>;
  const corrected = new Set(payments.map(({ reversalOf }) => reversalOf));
  return (
    <ul className="flex w-full flex-col divide-y divide-border text-sm">
      {payments.map((payment) => {
        const { id, method, reference, amount, direction, by, at, note } =
          payment;
        const done = corrected.has(id);
        return (
          <li
            key={id}
            className="flex flex-wrap items-start justify-between gap-3 py-3"
          >
            <div className="min-w-0">
              <p className="font-medium break-words">
                {fill(o.line, {
                  way: action.t.way[method],
                  reference: reference ?? "",
                })}
              </p>
              {note ? <p className="break-words">{note}</p> : null}
              <p className="text-xs text-fg-muted">
                {fill(o.by, { name: by, date: formatFullTime(at) })}
              </p>
              {done || payment.reversalOf ? (
                <p className="text-xs text-warning">
                  {done ? o.reversed : o.reversal}
                </p>
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              <Amount money={amount} minus={direction === "out"} />
              {canReverse && direction === "in" && !done ? (
                <ReversePayment payment={payment} {...action} />
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
