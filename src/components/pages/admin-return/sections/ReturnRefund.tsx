import { Facts, Panel } from "@/components/shared/admin";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { formatFullTime } from "@/lib/date/format-full-time";
import { formatMoney } from "@/lib/money/format-money";
import type { ReturnSectionProps } from "@/types/components/pages/admin-return";

// The refund record: how much, how, who asked and who decided.
export function ReturnRefund({ item: { refund }, t }: ReturnSectionProps) {
  if (!refund) return null;
  const r = t.refund;
  const f = r.facts;
  const rows = [
    { label: f.amount, value: formatMoney(refund.amount.amount) },
    { label: f.status, value: r.status[refund.status] },
    { label: f.method, value: r.methods[refund.method] },
    { label: f.number, value: refund.number && toLocalPhone(refund.number) },
    { label: f.requestedBy, value: refund.requestedBy },
    { label: f.decidedBy, value: refund.decidedBy },
    { label: f.reference, value: refund.reference },
    { label: f.paidAt, value: refund.paidAt && formatFullTime(refund.paidAt) },
  ];
  return (
    <Panel id="return-refund" title={r.heading}>
      <Facts className="p-5" items={rows.filter(({ value }) => value)} />
    </Panel>
  );
}
