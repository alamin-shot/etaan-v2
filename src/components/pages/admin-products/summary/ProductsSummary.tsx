import Link from "next/link";

import { StatTile } from "@/components/shared/admin";
import { productsHref } from "@/lib/admin/products/products-href";
import { formatNumber } from "@/lib/text/format-number";
import type { ProductsSummaryProps } from "@/types/components/pages/admin-products";

// Four real counts over the whole catalogue (D-273 Q8); each opens the list it counted. The one
// being shown is marked.
export function ProductsSummary({ summary, current, t }: ProductsSummaryProps) {
  const cards = [
    {
      label: t.products.total,
      value: summary.total,
      href: productsHref({}),
      icon: "box",
      tone: "info",
    },
    {
      label: t.productStatus.active,
      value: summary.active,
      href: productsHref({ status: "active" }),
      icon: "check-circle",
      tone: "success",
    },
    {
      label: t.products.stock.low,
      value: summary.lowStock,
      href: productsHref({ stock: "low" }),
      icon: "warning",
      tone: "accent",
    },
    {
      label: t.products.stock.out,
      value: summary.outOfStock,
      href: productsHref({ stock: "out" }),
      icon: "close-circle",
      tone: "danger",
    },
  ] as const;
  return (
    <ul className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map(({ href, value, ...card }) => (
        <li key={card.icon}>
          <Link
            href={href}
            aria-current={href === current ? "true" : undefined}
            className="stat-card-link block h-full rounded-card"
          >
            <StatTile {...card} value={formatNumber(value)} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
