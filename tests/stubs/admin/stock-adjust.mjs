import { ok, refuse } from "./answer.mjs";
import { PRODUCTS } from "./products.mjs";
import { detailOf } from "./product-details.mjs";
import { changeStock, skuOf } from "./stock-tools.mjs";

const COST = 90000;

const numbers = (cells, sold) => {
  const inStock = cells.reduce((sum, { qty }) => sum + qty, 0);
  return { inStock, value: inStock * COST, sold, daysLeft: sold ? 12 : null };
};

/** The rows of the stock report (plan 27): products, or one product's colours and sizes. */
export function stockRows({ productId }) {
  if (!productId)
    return PRODUCTS.map(({ id, name }, i) => ({
      key: id,
      label: name,
      ...numbers(detailOf({ id }).stock, i ? 0 : 5),
    }));
  const { name } = PRODUCTS.find(({ id }) => id === productId);
  return detailOf({ id: productId }).stock.map((cell) => ({
    key: `${productId}-${cell.colour}-${cell.size}`,
    label: name,
    colour: cell.colour,
    size: cell.size,
    ...numbers([cell], 0),
  }));
}

export const STOCK_ADJUST = {
  "POST /stock/adjust": ({ body: { lines, reason, note }, staff }) => {
    if (lines.some((one) => skuOf(one.skuId).cell.qty !== one.expected))
      return refuse(409, "STOCK_CHANGED");
    for (const { skuId, change } of lines)
      changeStock(skuId, change, reason, staff.name, note || null);
    return ok({ changed: lines.length });
  },
};
