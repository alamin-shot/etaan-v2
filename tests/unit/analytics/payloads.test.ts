import { describe, expect, it } from "vitest";

import { TEST_ADDRESS } from "../../helpers/mock-checkout";
import { orderPurchase } from "@/lib/analytics/order-purchase";
import { safePageUrl } from "@/lib/analytics/safe-page-url";
import type { Order } from "@/types/api/orders";

const bdt = (amount: number) => ({ amount, currency: "BDT" as const });
const order: Order = {
  id: "ord_secret",
  number: "ET-1001",
  placedAt: "2026-12-22T10:00:00+06:00",
  status: { delivery: "placed", money: "due" },
  timeline: [{ status: "placed", at: "2026-12-22T10:00:00+06:00" }],
  courier: null,
  paymentMethod: "cod",
  address: TEST_ADDRESS,
  delivery: { zone: "dhaka", zoneName: "Dhaka", etaDays: { min: 1, max: 2 } },
  pricing: {
    subtotal: bdt(298_000),
    delivery: bdt(6_050),
    total: bdt(304_050),
  },
  lines: [
    {
      skuId: "s1",
      product: {
        id: "p1",
        slug: "oxford-shirt",
        name: "Oxford shirt",
        image: { src: "/a.jpg", alt: "", width: 1, height: 1 },
      },
      colour: { code: "white", name: "White" },
      size: { code: "m", label: "M" },
      qty: 2,
      unitPrice: bdt(149_000),
      lineTotal: bdt(298_000),
    },
  ],
};

describe("what is sent to Google", () => {
  it("a purchase is in taka and says nothing about the customer", () => {
    const event = orderPurchase(order);
    expect(event.params).toEqual({
      transaction_id: "ET-1001",
      currency: "BDT",
      value: 3040.5,
      shipping: 60.5,
      items: [
        {
          item_id: "p1",
          item_name: "Oxford shirt",
          item_variant: "White / M",
          price: 1490,
          quantity: 2,
        },
      ],
    });
  });

  it.each([
    ["/c/men?sort=new&page=2", "/c/men"],
    ["/search?q=0171+234", "/search"],
    ["/login?returnTo=%2Forder%2Ford_1", "/login"],
    ["/order/ord_1", "/order/:id"],
    ["/account/orders/ord_1", "/account/orders/:id"],
    ["/?utm_source=fb&gclid=x&email=a%40b.c", "/?utm_source=fb&gclid=x"],
  ])("%s is reported as %s", (path, reported) => {
    expect(safePageUrl(`https://etaan.test${path}`)).toBe(
      `https://etaan.test${reported}`,
    );
  });
});
