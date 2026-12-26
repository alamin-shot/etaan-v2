import { ok, page, refuse } from "./answer.mjs";
import { detailOf } from "./product-details.mjs";
import { PRODUCTS } from "./products.mjs";

const changes = [];
const costs = new Map([["linen-shirt", 90000]]);

/** The product, colour and size behind "linen-shirt-white-M". */
export function skuOf(skuId) {
  const { id, name } = PRODUCTS.find((one) => skuId.startsWith(one.id));
  const [colour, size] = skuId.slice(id.length + 1).split("-");
  const options = `${colour[0].toUpperCase()}${colour.slice(1)} · ${size}`;
  const cell = detailOf({ id }).stock.find(
    (one) => one.colour === colour && one.size === size,
  );
  return { item: { skuId, productId: id, name, options, image: null }, cell };
}

export const setCost = (productId, cost) => costs.set(productId, cost);

export function changeStock(skuId, change, reason, by, note = null) {
  const { item, cell } = skuOf(skuId);
  cell.qty += change;
  changes.unshift({
    id: `change-${changes.length + 1}`,
    at: new Date().toISOString(),
    item,
    change,
    left: cell.qty,
    reason,
    by,
    order: null,
    note,
  });
}
changeStock("linen-shirt-white-M", -1, "order", null);
changes[0].order = { id: "ord_1", number: "ET-10000001" };
changeStock("cotton-polo-white-L", 1, "correction", "Test Owner", "Found one");

// Stock history, counts and costs (BACKEND-ADMIN §16).
export const STOCK_TOOLS = {
  "GET /stock/history": ({ query: { q = "", reason, page: number } }) =>
    ok(
      page(
        changes.filter(
          (one) =>
            (!reason || one.reason === reason) &&
            one.item.name.toLowerCase().includes(q.toLowerCase()),
        ),
        number,
      ),
    ),
  "POST /stock/count": ({ body: { lines, note }, staff }) => {
    if (lines.some((one) => skuOf(one.skuId).cell.qty !== one.expected))
      return refuse(409, "STOCK_CHANGED");
    const different = lines.filter((one) => one.counted !== one.expected);
    for (const { skuId, expected, counted } of different)
      changeStock(skuId, counted - expected, "count", staff.name, note || null);
    return ok({ corrected: different.length });
  },
  "GET /products/:id/cost": ({ params }) =>
    ok({ cost: costs.get(params.id) ?? null }),
  "PUT /products/:id/cost": ({ params, body }) => {
    setCost(params.id, body.cost);
    return ok(body);
  },
};
