import { DiscountCard } from "./DiscountCard";
import { DiscountCode } from "./DiscountCode";
import { DiscountStatus } from "@/components/pages/admin-discounts/DiscountStatus";
import { ShortTime } from "@/components/shared/admin";
import { AdminList } from "@/components/shared/admin/list";
import { discountText } from "@/lib/admin/discounts/discount-text";
import { discountsHref } from "@/lib/admin/discounts/discounts-href";
import { usedText } from "@/lib/admin/discounts/used-text";
import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { DiscountsTableProps } from "@/types/components/pages/admin-discount";

// One row per code, all on the server.
export function DiscountsTable(props: DiscountsTableProps) {
  const { list, query, tools, admin, t } = props;
  const c = t.columns;
  return (
    <AdminList
      caption={t.tabs.codes}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.code}
      columns={[
        {
          id: "code",
          header: c.code,
          cell: (row) => <DiscountCode row={row} />,
        },
        { id: "value", header: c.value, cell: (row) => discountText(row, t) },
        {
          id: "status",
          header: c.status,
          cell: (row) => (
            <DiscountStatus status={row.status} label={t.status[row.status]} />
          ),
        },
        {
          id: "used",
          header: c.used,
          align: "end",
          cell: (row) => (
            <span className="tabular-nums">{usedText(row, t)}</span>
          ),
        },
        {
          id: "given",
          header: c.given,
          align: "end",
          cell: (row) => (
            <span className="tabular-nums">
              {formatMoney(row.givenAway.amount)}
            </span>
          ),
        },
        {
          id: "ends",
          header: c.ends,
          cell: (row) =>
            row.endsAt ? (
              <ShortTime time={staffTime(row.endsAt, admin.today)} />
            ) : (
              t.noEnd
            ),
        },
      ]}
      card={(row) => <DiscountCard row={row} t={t} />}
      pages={{ ...list, hrefFor: (n) => discountsHref(query, n) }}
      tools={tools}
      item={({ active }) => ({ opens: true, active })}
      t={admin.list}
    />
  );
}
