import { Facts, Panel } from "@/components/shared/admin";
import { PayoutStatus } from "@/components/pages/admin-billing/payouts/PayoutStatus";
import { formatLongDate } from "@/lib/date/format-long-date";
import { formatMoney } from "@/lib/money/format-money";
import type { PayoutFactsProps } from "@/types/components/pages/admin-billing";

// Who paid what, when, and whether it was right.
export function PayoutFacts({ payout, t, children }: PayoutFactsProps) {
  const p = t.payouts;
  const { expected, received } = payout;
  return (
    <Panel id="payout" title={payout.name} className="max-w-xl">
      <div className="flex flex-col items-start gap-5 p-5">
        <Facts
          className="w-full"
          items={[
            {
              label: p.status,
              value: <PayoutStatus status={payout.status} t={t} />,
            },
            { label: p.paidAt, value: formatLongDate(payout.paidAt) },
            { label: p.reference, value: payout.reference },
            { label: p.expected, value: formatMoney(expected.amount) },
            { label: p.received, value: formatMoney(received.amount) },
            {
              label: p.difference,
              value: formatMoney(received.amount - expected.amount),
            },
            ...(payout.explanation
              ? [{ label: p.why, value: payout.explanation }]
              : []),
            ...(payout.note ? [{ label: p.note, value: payout.note }] : []),
          ]}
        />
        {children}
      </div>
    </Panel>
  );
}
