import type {
  OrderQuoteRequest,
  StaffDiscount,
} from "@/types/api/admin/order-desk";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { OrderItemsValues } from "@/types/forms/admin-order-desk";
import type { QuoteInput } from "@/types/hooks/admin-order-desk";

export const emptyOrderItems = (): OrderItemsValues => ({
  lines: [],
  kind: "none",
  percent: "",
  amount: null,
  reason: "",
  total: null,
});

// The lines of a placed order, to change them or to order the same again. Two sizes of one product
// are two lines.
export const orderItemLines = ({ lines }: Pick<AdminOrder, "lines">) =>
  lines.map(({ skuId, qty, product, colour, size }) => ({
    skuId,
    qty,
    name: product.name,
    options: `${colour.name} · ${size.label}`,
    image: product.image.src,
  }));

// The order as "Change items" starts: a discount staff gave comes back as an amount.
export const orderItemsOf = (order: AdminOrder): OrderItemsValues => {
  const { discount } = order.pricing;
  const own = discount && !discount.code ? discount.amount.amount : null;
  return {
    ...emptyOrderItems(),
    lines: orderItemLines(order),
    kind: own ? "amount" : "none",
    amount: own,
    reason: own ? (order.discountReason ?? "") : "",
  };
};

const quantities = (lines: OrderItemsValues["lines"]) =>
  lines.map(({ skuId, qty }) => ({ skuId, qty }));

const discountValue = ({
  kind,
  percent,
  amount,
}: Pick<OrderItemsValues, "kind" | "percent" | "amount">) => {
  const value = kind === "percent" ? Number(percent) : (amount ?? 0);
  if (kind === "none" || !Number.isInteger(value) || value <= 0) return null;
  return kind === "percent" && value > 100 ? null : { kind, value };
};

// What to ask the backend for a total; null while there is nothing to price.
export const quoteRequest = ({
  lines,
  districtCode,
  orderId,
  ...discount
}: QuoteInput): OrderQuoteRequest | null =>
  lines.length
    ? {
        orderId,
        lines: quantities(lines),
        districtCode: districtCode || null,
        discount: discountValue(discount),
      }
    : null;

// Checked values → what a new or changed order sends.
export function orderItemsBody({
  lines,
  total,
  reason,
  ...value
}: OrderItemsValues) {
  const off = discountValue(value);
  const discount: StaffDiscount = off ? { ...off, reason } : null;
  return { lines: quantities(lines), total: total ?? 0, discount };
}
