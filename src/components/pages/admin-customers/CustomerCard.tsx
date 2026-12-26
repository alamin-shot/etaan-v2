import { CustomerName } from "./CustomerName";
import { ShortTime } from "@/components/shared/admin";
import { CallButton } from "@/components/shared/admin/contact";
import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { CustomerCardProps } from "@/types/components/pages/admin-customer";

// One customer on a phone, with a call button.
export function CustomerCard({ row, t, admin }: CustomerCardProps) {
  const c = t.columns;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <CustomerName row={row} t={t} />
        <CallButton
          name={row.name}
          phone={row.phone}
          t={admin.contactButtons}
        />
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-fg-muted">
        <span>
          {c.orders}: {row.orders}
        </span>
        <span>
          {c.spent}: {formatMoney(row.spent.amount)}
        </span>
        {row.refused ? (
          <span className="font-medium text-danger">
            {c.refused}: {row.refused}
          </span>
        ) : null}
        {row.lastOrderAt ? (
          <ShortTime time={staffTime(row.lastOrderAt, admin.today)} />
        ) : (
          t.noOrders
        )}
      </p>
    </div>
  );
}
