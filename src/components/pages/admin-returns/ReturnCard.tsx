import { ReturnLink } from "./ReturnLink";
import { ShortTime } from "@/components/shared/admin";
import { ReturnStatus } from "@/components/shared/admin/returns/ReturnStatus";
import { staffTime } from "@/lib/date/staff-time";
import type { ReturnCardProps } from "@/types/components/pages/admin-return";

// One case on a phone.
export function ReturnCard({ row, admin, t }: ReturnCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <ReturnLink row={row} />
        <ReturnStatus status={row.status} t={t} />
      </div>
      <span>{row.customer.name}</span>
      <p className="flex flex-wrap gap-x-3 text-fg-muted">
        <span>{t.kind[row.kind]}</span>
        <span>{row.orderNumber}</span>
        <ShortTime time={staffTime(row.createdAt, admin.today)} />
      </p>
    </div>
  );
}
