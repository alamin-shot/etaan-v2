import { ReturnButton } from "./ReturnButton";
import { ReturnStatus } from "@/components/shared/admin/returns/ReturnStatus";
import { Button } from "@/components/ui/button";
import { returnReasons } from "@/lib/admin/lists/fixed-choices";
import { returnHref } from "@/lib/admin/returns/returns-href";
import { returnLines } from "@/lib/admin/returns/return-lines";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { formatLongDate } from "@/lib/date/format-long-date";
import { isPast } from "@/lib/date/is-past";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import {
  returnableSchema,
  returnListSchema,
} from "@/validations/api/admin/return-schemas";
import type { OrderReturnsProps } from "@/types/components/pages/admin-order-returns";

// The order's cases, and "Open a return" while items may still come back. Its own request: the
// order never waits for it.
export async function OrderReturns({ order, canEdit }: OrderReturnsProps) {
  const [admin, t, list, returnable, options] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminReturns"),
    staffData(
      { method: "GET", path: "/admin/returns", query: { q: order.number } },
      returnListSchema,
    ),
    staffData(
      { method: "GET", path: `/admin/orders/${order.id}/returnable` },
      returnableSchema,
    ),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  if (!list.ok || !returnable.ok) {
    return (
      <p role="alert" className="text-sm text-danger">
        {t.order.failed}
      </p>
    );
  }
  const cases = list.data.items.filter(({ orderId }) => orderId === order.id);
  const lines = returnLines(order, returnable.data);
  const { until } = returnable.data;
  const open = until !== null && !isPast(until);
  const closed = until ? t.order.late : t.order.notYet;
  return (
    <div className="flex flex-col items-start gap-4 text-sm">
      {cases.map(({ id, number, status }) => (
        <div key={id} className="flex flex-wrap items-center gap-3">
          <Button
            href={returnHref(id)}
            prefetch={false}
            variant="link"
            size="sm"
          >
            {number}
          </Button>
          <ReturnStatus status={status} t={t} />
        </div>
      ))}
      {cases.length ? null : <p className="text-fg-muted">{t.order.none}</p>}
      <p>
        {open ? fill(t.order.until, { date: formatLongDate(until) }) : closed}
      </p>
      {canEdit && open && lines.length ? (
        <ReturnButton
          order={{ id: order.id, number: order.number }}
          lines={lines}
          colours={options.ok ? options.data.colours : []}
          reasons={(await returnReasons(t)).options}
          t={t}
          ui={uiText(admin)}
        />
      ) : null}
    </div>
  );
}
