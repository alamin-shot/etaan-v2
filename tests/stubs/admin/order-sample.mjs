import { taka } from "./answer.mjs";

const image = {
  src: "/mock/products/dress-beige-back.webp",
  alt: "Linen shirt",
  width: 1200,
  height: 1600,
};
export const line = (id, name, price) => ({
  id,
  skuId: `sku-${id}`,
  product: { id: "linen-shirt", slug: "oxford-shirt", name, image },
  colour: { code: "white", name: "White" },
  size: { code: "M", label: "M" },
  qty: 1,
  unitPrice: taka(price),
  lineTotal: taka(price),
});

export const order = (id, number, lines) => ({
  id,
  number,
  placedAt: "2026-12-18T12:00:00+06:00",
  status: { delivery: "delivered", money: "collected" },
  timeline: [
    { status: "placed", at: "2026-12-18T12:00:00+06:00" },
    { status: "delivered", at: "2026-12-21T12:00:00+06:00" },
  ],
  courier: null,
  paymentMethod: "cod",
  lines,
  address: {
    name: "Rafi Karim",
    phone: "+8801711000002",
    email: null,
    divisionCode: "dhaka",
    districtCode: "dhaka",
    area: "Dhanmondi",
    street: "House 1, Road 2",
    note: "",
  },
  delivery: {
    zone: "inside_dhaka",
    zoneName: "Inside Dhaka",
    etaDays: { min: 1, max: 2 },
  },
  pricing: {
    subtotal: taka(2700),
    discount: null,
    delivery: taka(70),
    total: taka(2770),
  },
  version: 1,
  guest: true,
  cancelReason: null,
  notes: [],
  customer: { id: "cus_rafi", refused: 3, blocked: false },
  source: "web",
  tags: [],
  assignee: null,
  calls: [],
  discountReason: null,
});
