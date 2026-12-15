import type { AuthStore } from "@/types/store/auth";

export const selectAuthStatus = (state: AuthStore) => state.status;

export const selectUser = (state: AuthStore) => state.user;

export const selectIsAuthenticated = (state: AuthStore) =>
  state.status === "authenticated";

export const selectAuthActions = (state: AuthStore) => ({
  setUser: state.setUser,
  setAnonymous: state.setAnonymous,
});
