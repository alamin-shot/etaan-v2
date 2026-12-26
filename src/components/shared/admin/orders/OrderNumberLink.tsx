import Link from "next/link";

import { orderHref } from "@/lib/admin/orders/orders-href";
import type { OrderNumberLinkProps } from "@/types/components/pages/admin-orders";

// The order number opens the order.
export function OrderNumberLink({ row }: OrderNumberLinkProps) {
  return (
    <Link
      href={orderHref(row.id)}
      prefetch={false}
      className="font-semibold whitespace-nowrap underline-offset-4 hover:underline focus-visible:underline"
    >
      {row.number}
    </Link>
  );
}
