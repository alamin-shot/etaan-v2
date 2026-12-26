import Link from "next/link";

import { DiscountStatus } from "@/components/pages/admin-discounts/DiscountStatus";
import { ShortTime } from "@/components/shared/admin";
import { AdminList, ListEmpty } from "@/components/shared/admin/list";
import {
  flashSaleHref,
  flashSalesHref,
} from "@/lib/admin/discounts/discounts-href";
import { staffTime } from "@/lib/date/staff-time";
import type { FlashSaleList } from "@/types/api/admin/discounts";
import type { FlashSalesTableProps } from "@/types/components/pages/admin-flash-sale";

// One row per sale, all on the server.
export function FlashSalesTable(props: FlashSalesTableProps) {
  const { list, tools, admin, t } = props;
  const s = t.sales;
  const time = (iso: string) => (
    <ShortTime time={staffTime(iso, admin.today)} />
  );
  const link = ({ id, title }: FlashSaleList["items"][number]) => (
    <Link
      href={flashSaleHref(id)}
      prefetch={false}
      className="font-semibold break-words underline-offset-4 hover:underline focus-visible:underline"
    >
      {title}
    </Link>
  );
  const status = ({ status: value }: FlashSaleList["items"][number]) => (
    <DiscountStatus status={value} label={s.status[value]} />
  );
  return (
    <AdminList
      caption={t.tabs.sales}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.title}
      columns={[
        { id: "title", header: s.columns.title, cell: link },
        { id: "status", header: s.columns.status, cell: status },
        {
          id: "starts",
          header: s.columns.starts,
          cell: (row) => time(row.startsAt),
        },
        { id: "ends", header: s.columns.ends, cell: (row) => time(row.endsAt) },
      ]}
      card={(row) => (
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            {link(row)}
            {status(row)}
          </div>
          <p className="flex gap-2 text-fg-muted">
            {time(row.startsAt)} – {time(row.endsAt)}
          </p>
        </div>
      )}
      pages={{ ...list, hrefFor: flashSalesHref }}
      empty={<ListEmpty text={s.empty} />}
      tools={tools}
      item={() => ({ opens: true })}
      t={admin.list}
    />
  );
}
