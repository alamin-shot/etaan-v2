import type { Cart, CartLine, ColourSize } from "@/types/api/cart";
import type { QuickAddTarget } from "@/types/store/cart";

export type AddToBagApi = {
  adding: boolean;
  /** Error code of the last failed add (e.g. QTY_LIMIT, OUT_OF_STOCK), or null. */
  errorCode: string | null;
  /** After QTY_LIMIT: the most this line may hold, from the server. */
  limit: number | null;
  /** The bag line that was added to, or null when it failed. */
  add: (skuId: string) => Promise<CartLine | null>;
};

export type CartDrawerApi = {
  open: boolean;
  onClose: () => void;
  cart: Cart | null;
  failed: boolean;
};

export type LoadCartApi = { failed: boolean; retry: () => void };

export type CartPageApi = LoadCartApi & { cart: Cart | null };

export type CartLineApi = {
  pending: boolean;
  setQty: (qty: number) => void;
  remove: () => void;
};

export type CartCountApi = {
  count: number | null;
  openDrawer: () => void;
};

export type QuickAddApi = {
  target: QuickAddTarget | null;
  sizes: ColourSize[] | null;
  failed: boolean;
  adding: boolean;
  errorCode: string | null;
  limit: number | null;
  onAdd: (skuId: string) => void;
  onClose: () => void;
};

export type QuickAddTexts = { added: string; viewBag: string };
