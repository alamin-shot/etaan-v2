import type { Address, PaymentMethod } from "@/types/api/checkout";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { RawResponse } from "@/types/data-source/request";
import type { MockCartOwner } from "@/types/mocks/cart";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockContext } from "@/types/mocks/handler";

/** `price` = the price the customer agreed to, checked again when ordering (§18.2). */
export type MockOrderedLine = { skuId: string; qty: number; price: number };

// One checkout in the mock store. The address lives here only (D-075).
export type MockCheckout = {
  id: string;
  session: string;
  userId: string | null;
  lines: MockOrderedLine[];
  address: Address | null;
  paymentMethod: PaymentMethod | null;
  /** The number a phone code was confirmed for, in this checkout. */
  verifiedPhone: string | null;
  /** When the current hold began and ends (epoch ms). */
  holdStart: number;
  heldUntil: number;
  orderId: string | null;
};

/** Items held by one checkout until `until` (epoch ms). */
export type MockHold = {
  until: number;
  lines: { skuId: string; qty: number }[];
};

export type MockHolds = Record<string, MockHold>;

/** A checkout call after the owner check: who, which checkout, and the whole catalogue. */
export type MockCheckoutCall = {
  context: MockContext;
  owner: MockCartOwner;
  record: MockCheckout;
  products: MockProduct[];
};

export type MockCheckoutAccess =
  { ok: true; call: MockCheckoutCall } | { ok: false; response: RawResponse };

/** A saved order: what staff see, plus who may read it in the shop. */
export type MockOrder = Omit<AdminOrder, "guest"> & {
  session: string;
  userId: string | null;
};

/** Who receives a demo order, and where. */
export type MockCustomer = Pick<
  Address,
  "name" | "divisionCode" | "districtCode" | "area" | "street"
>;

/** What a staff change makes of an order, or the refusal to send. */
export type MockOrderChange =
  { ok: true; order: MockOrder } | { ok: false; response: RawResponse };
