import { ProductCostForm } from "./ProductCostForm";
import { Facts, Panel } from "@/components/shared/admin";
import { profitOf } from "@/lib/admin/purchasing/profit-of";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import { productCostSchema } from "@/validations/api/admin/stock-history-schemas";
import type { ProductCostProps } from "@/types/components/pages/admin-stock-tools";

// What one piece costs and earns (plan 25 M). Only for roles with products.cost; the editor never
// waits for it.
export async function ProductCost({ productId, price }: ProductCostProps) {
  const [admin, t, result] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    staffData(
      { method: "GET", path: `/admin/products/${productId}/cost` },
      productCostSchema,
    ),
  ]);
  if (!result.ok) return null;
  const { cost } = result.data;
  const c = t.cost;
  const { profit, margin } = profitOf(price, cost);
  const money = (value: number | null) =>
    value === null ? c.unknown : formatMoney(value);
  return (
    <Panel
      id="product-cost"
      title={c.heading}
      description={c.description}
      className="max-w-xl"
    >
      <div className="flex flex-col items-start gap-5 p-5">
        <Facts
          className="w-full"
          items={[
            { label: c.price, value: formatMoney(price) },
            { label: c.cost, value: money(cost) },
            { label: c.profit, value: money(profit) },
            {
              label: c.margin,
              value: margin === null ? c.unknown : `${margin}%`,
            },
          ]}
        />
        <ProductCostForm
          key={cost}
          productId={productId}
          cost={cost}
          t={t}
          ui={uiText(admin)}
        />
      </div>
    </Panel>
  );
}
