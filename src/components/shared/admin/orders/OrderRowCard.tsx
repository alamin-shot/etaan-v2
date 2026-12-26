import { OrderNumberLink } from "./OrderNumberLink";
import { OrderTags } from "./OrderTags";
import { CallButton } from "@/components/shared/admin/contact";
import { DeliveryBadge } from "@/components/shared/admin/list/DeliveryBadge";
import { MoneyBadge } from "@/components/shared/admin/list/MoneyBadge";
import { ShortTime } from "@/components/shared/admin/ShortTime";
import type { OrderRowCardProps } from "@/types/components/pages/admin-orders";

// One order on a phone (D-310): number, total, customer, both statuses and a call button.
export function OrderRowCard({ row, t }: OrderRowCardProps) {
  const { name, phone } = row.customer;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col">
          <OrderNumberLink row={row} />
          <span className="text-xs text-fg-muted">
            <ShortTime time={row.placed} />
          </span>
        </div>
        <span className="font-semibold tabular-nums">{row.totalText}</span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate">{name}</span>
          <span className="text-xs text-fg-muted">{row.phoneText}</span>
        </div>
        <CallButton name={name} phone={phone} t={t.contactButtons} />
      </div>
      <div className="flex flex-wrap gap-2">
        <DeliveryBadge status={row.status.delivery} t={t} />
        <MoneyBadge status={row.status.money} t={t} />
        <OrderTags tags={row.tagTexts} />
      </div>
    </div>
  );
}
