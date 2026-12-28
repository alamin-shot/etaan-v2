import type { ReactNode } from "react";

import type { Cart, CartLine, CartWarning } from "@/types/api/cart";
import type { QuickAddApi } from "@/types/hooks/cart";
import type { Messages } from "@/types/i18n/messages";
import type { QuickAddTarget } from "@/types/store/cart";

export type CartLabels = Messages["cart"];

export type AddProblemLabels = Pick<
  CartLabels,
  "qtyLimit" | "soldOut" | "bagFull" | "failed"
>;

export type AddToBagButtonProps = {
  /** The chosen SKU; undefined until a size is chosen. */
  skuId?: string;
  /** The same, read when the button is pressed. */
  skuNow: () => string | undefined;
  soldOut: boolean;
  label: string;
  labels: AddProblemLabels & Pick<CartLabels, "adding" | "chooseSize">;
};

export type CartBagButtonProps = {
  label: string;
  countOne: string;
  countMany: string;
};

export type CartLayerProps = { labels: CartLabels; soldOutLabel: string };

export type CartDrawerViewProps = {
  open: boolean;
  onClose: () => void;
  cart: Cart | null;
  failed: boolean;
  labels: CartLabels;
};

export type CartLineListProps = {
  cart: Cart;
  labels: CartLabels;
  /** Runs when a product link is followed (closes the drawer). */
  onNavigate?: () => void;
};

export type CartLineProps = {
  line: CartLine;
  labels: CartLabels;
  /** Set when fewer can be bought than the customer wanted. */
  reduced?: CartWarning;
  onNavigate?: () => void;
};

export type CartLineViewProps = CartLineProps & {
  pending: boolean;
  onQty: (qty: number) => void;
  onRemove: () => void;
};

export type CartLineNotesProps = Pick<
  CartLineProps,
  "line" | "labels" | "reduced"
>;

/** Without `onClose` the button leads to the home page. */
export type CartEmptyProps = { labels: CartLabels; onClose?: () => void };

export type CartSummaryProps = {
  cart: Cart;
  labels: CartLabels;
  /** The drawer's "View bag" link. */
  children?: ReactNode;
};

export type CheckoutButtonProps = { labels: CartLabels; blocked: boolean };

export type QuickAddTriggerProps = {
  target: QuickAddTarget;
  label: string;
};

export type QuickAddSheetViewProps = QuickAddApi & {
  target: QuickAddTarget;
  labels: CartLabels;
  soldOutLabel: string;
};
