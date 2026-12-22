import Image from "next/image";
import Link from "next/link";

import { OrderStatusBadge } from "@/components/features/orders";
import { PriceTag } from "@/components/ui/price-tag";
import { formatLongDate } from "@/lib/date/format-long-date";
import { countText } from "@/lib/text/count-text";
import { fill } from "@/lib/text/fill";
import type { OrderRowProps } from "@/types/components/pages/account-orders";

// One order: photo of the first item, number, date, items, status and total. The whole row opens it.
export function OrderRow({ order, t }: OrderRowProps) {
  return (
    <li className="relative flex items-center gap-4 py-4 text-sm">
      <Image
        src={order.image.src}
        alt=""
        width={56}
        height={70}
        sizes="56px"
        className="h-17.5 w-14 shrink-0 object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <Link
          href={`/account/orders/${order.id}`}
          prefetch={false}
          aria-label={fill(t.viewOrder, { number: order.number })}
          className="font-bold after:absolute after:inset-0 hover:underline"
        >
          {order.number}
        </Link>
        <p className="text-fg-muted">
          {fill(t.placedOn, { date: formatLongDate(order.placedAt) })} ·{" "}
          {countText(order.itemCount, t.itemOne, t.itemMany)}
        </p>
        <OrderStatusBadge status={order.status.delivery} t={t} />
      </div>
      <PriceTag amount={order.total.amount} />
    </li>
  );
}
