import { taka } from "./answer.mjs";
import { orders } from "./orders.mjs";
import { PRODUCTS } from "./products.mjs";

const image = {
  src: "/mock/products/dress-beige-back.webp",
  alt: "Product photo",
  width: 1200,
  height: 1600,
};

// A line of an order for a SKU: an existing one, or product--colour--size of the catalogue.
function lineOf(skuId) {
  const known = orders.flatMap(({ lines }) => lines);
  const old = known.find((line) => line.skuId === skuId);
  if (old) return old;
  const row = PRODUCTS.find(({ id }) => skuId.startsWith(id));
  const [colour, size] = skuId.slice(row.id.length).split("-").filter(Boolean);
  return {
    id: skuId,
    skuId,
    product: { id: row.id, slug: row.slug, name: row.name, image },
    colour: { code: colour, name: colour[0].toUpperCase() + colour.slice(1) },
    size: { code: size.toUpperCase(), label: size.toUpperCase() },
    unitPrice: row.price,
  };
}

const offOf = (discount, subtotal) => {
  if (!discount) return 0;
  return discount.kind === "percent"
    ? Math.floor((subtotal * discount.value) / 10_000) * 100
    : Math.min(discount.value, subtotal);
};

/** Lines and totals as the backend works them out. */
export function price({ lines, discount, districtCode }) {
  const priced = lines.map(({ skuId, qty }) => {
    const line = lineOf(skuId);
    const amount = line.unitPrice.amount * qty;
    return { ...line, qty, lineTotal: { amount, currency: "BDT" } };
  });
  const subtotal = priced.reduce(
    (sum, { lineTotal }) => sum + lineTotal.amount,
    0,
  );
  const off = offOf(discount, subtotal);
  const fee = districtCode ? (districtCode === "dhaka" ? 7000 : 13000) : null;
  const money = (amount) => ({ ...taka(0), amount });
  return {
    lines: priced,
    pricing: {
      subtotal: money(subtotal),
      discount: off ? { code: "", amount: money(off) } : null,
      delivery: fee === null ? null : money(fee),
      total: money(subtotal - off + (fee ?? 0)),
    },
  };
}
