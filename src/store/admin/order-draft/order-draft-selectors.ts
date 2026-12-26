import type { OrderDraftStore } from "@/types/store/order-draft";

export const selectOrderDraft = (state: OrderDraftStore) => state.draft;
export const selectKeepOrderDraft = (state: OrderDraftStore) => state.keep;
export const selectForgetOrderDraft = (state: OrderDraftStore) => state.forget;
