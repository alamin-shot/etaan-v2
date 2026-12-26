import type { OrderViewsStore } from "@/types/store/order-views";

export const selectOrderViews = (state: OrderViewsStore) => state.views;
export const selectSaveOrderView = (state: OrderViewsStore) => state.save;
export const selectRemoveOrderView = (state: OrderViewsStore) => state.remove;
