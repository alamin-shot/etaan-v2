import Image from "next/image";

import { PriceTag } from "@/components/ui/price-tag";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { OrderLinesProps } from "@/types/components/features/orders";

// The items of a checkout or an order, read only: photo, name, colour / size, quantity, total.
export function OrderLines({ lines, t }: OrderLinesProps) {
  return (
    <ul className="flex flex-col divide-y divide-border" aria-label={t.items}>
      {lines.map((line) => (
        <li key={line.skuId} className="flex gap-3 py-3 text-sm">
          <Image
            src={line.product.image.src}
            alt=""
            width={56}
            height={70}
            sizes="56px"
            className="h-17.5 w-14 shrink-0 object-cover"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1 text-fg-muted">
            <p className="font-medium text-fg">{line.product.name}</p>
            <p>
              {line.colour.name} · {line.size.label}
            </p>
            <p>{fill(t.qty, { qty: formatNumber(line.qty) })}</p>
          </div>
          <PriceTag amount={line.lineTotal.amount} />
        </li>
      ))}
    </ul>
  );
}
