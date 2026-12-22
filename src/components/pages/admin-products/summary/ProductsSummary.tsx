import { StatLinks } from "@/components/shared/admin";
import { productsHref } from "@/lib/admin/products/products-href";
import type { ProductsSummaryProps } from "@/types/components/pages/admin-products";

// Counts over the whole catalogue (D-273 Q8).
export function ProductsSummary({ summary, current, t }: ProductsSummaryProps) {
  const cards = [
    {
      label: t.products.total,
      count: summary.total,
      href: productsHref({}),
      icon: "box",
      tone: "info",
    },
    {
      label: t.productStatus.active,
      count: summary.active,
      href: productsHref({ status: "active" }),
      icon: "check-circle",
      tone: "success",
    },
    {
      label: t.products.stock.low,
      count: summary.lowStock,
      href: productsHref({ stock: "low" }),
      icon: "warning",
      tone: "accent",
    },
    {
      label: t.products.stock.out,
      count: summary.outOfStock,
      href: productsHref({ stock: "out" }),
      icon: "close-circle",
      tone: "danger",
    },
  ] as const;
  return <StatLinks cards={cards} current={current} />;
}
