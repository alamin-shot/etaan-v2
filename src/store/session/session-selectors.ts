import type { SessionStore } from "@/types/store/session";

export const selectSessionStatus = (state: SessionStore) => state.status;

export const selectIsRefreshing = (state: SessionStore) =>
  state.status === "refreshing";
