import { AttentionCard } from "./AttentionCard";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { productsHref } from "@/lib/admin/products/products-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getOrderCounts } from "@/services/admin/order-counts";
import { getProductSummary } from "@/services/admin/product-summary";
import type { AttentionItem } from "@/types/components/pages/admin-overview";

// What waits for staff today, whatever the chosen dates: orders to confirm, failed deliveries, sold
// out products. A number the role may not see, or that didn't load, is left out.
export async function NeedsAttention() {
  const [t, orders, products] = await Promise.all([
    getDictionary("admin"),
    getOrderCounts(),
    getProductSummary(),
  ]);
  const items: AttentionItem[] = [
    ...(orders.ok
      ? ([
          {
            label: t.overview.attentionToConfirm,
            count: orders.data.toConfirm,
            href: ordersHref({ status: "placed" }),
            icon: "receipt",
          },
          {
            label: t.overview.attentionFailed,
            count: orders.data.failed,
            href: ordersHref({ status: "delivery_failed" }),
            icon: "warning",
          },
        ] as const)
      : []),
    ...(products.ok
      ? ([
          {
            label: t.overview.attentionSoldOut,
            count: products.data.summary.outOfStock,
            href: productsHref({ stock: "out" }),
            icon: "box",
          },
        ] as const)
      : []),
  ];
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="needs-attention">
      <h2 id="needs-attention" className="pb-3 text-sm font-semibold">
        {t.overview.attentionHeading}
      </h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.icon}>
            <AttentionCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
