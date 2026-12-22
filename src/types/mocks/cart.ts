import type { RawResponse } from "@/types/data-source/request";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockUserRecord } from "@/types/mocks/auth";

// A saved bag line: the wanted quantity and the price shown when it was added (L6).
export type MockCartLine = { skuId: string; qty: number; price?: number };

// Whose bag a call is about: the signed-in customer's, or the device's (cart_sid).
export type MockCartOwner = {
  ok: true;
  key: string;
  session: string;
  user: MockUserRecord | null;
};

export type MockCartOwnerResult =
  MockCartOwner | { ok: false; response: RawResponse };

// One size of one colour, with its price and stock now.
export type MockSku = {
  product: MockProduct;
  colour: string;
  size: string;
  price: number;
  status: "in_stock" | "low" | "out";
  stock: number;
  maxQty: number;
};
