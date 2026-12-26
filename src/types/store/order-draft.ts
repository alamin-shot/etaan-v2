import type {
  OrderItemsValues,
  OrderNewValues,
} from "@/types/forms/admin-order-desk";

/** A new order before it is saved: what is bought, never who buys it (§13.6). */
export type OrderDraft = Omit<OrderItemsValues, "total"> &
  Pick<OrderNewValues, "source">;

export type OrderDraftStore = {
  draft: OrderDraft | null;
  keep: (draft: OrderDraft) => void;
  forget: () => void;
};
