import type { Cart } from "@/types/api/cart";

export type DiscountRowProps = {
  discount: Cart["pricing"]["discount"];
  /** With {code}. */
  label: string;
};
