import type { AdminUiStore } from "@/types/store/admin";

export const selectNavCollapsed = (state: AdminUiStore) => state.navCollapsed;
export const selectNavOpen = (state: AdminUiStore) => state.navOpen;
export const selectPaletteOpen = (state: AdminUiStore) => state.paletteOpen;

export const selectAdminUiActions = (state: AdminUiStore) => ({
  toggleNavCollapsed: state.toggleNavCollapsed,
  setNavOpen: state.setNavOpen,
  setPaletteOpen: state.setPaletteOpen,
});

export const selectSetPaletteOpen = (state: AdminUiStore) =>
  state.setPaletteOpen;
