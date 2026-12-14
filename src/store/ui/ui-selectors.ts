import type { UiStore } from "@/types/store/ui";

export const selectTheme = (state: UiStore) => state.theme;

export const selectSetTheme = (state: UiStore) => state.setTheme;

export const selectMenuOpen = (state: UiStore) => state.menuOpen;

export const selectMenuAudience = (state: UiStore) => state.menuAudience;

export const selectMenuActions = (state: UiStore) => ({
  openMenu: state.openMenu,
  closeMenu: state.closeMenu,
  setMenuAudience: state.setMenuAudience,
});

export const selectProductDrawer = (state: UiStore) => state.productDrawer;

export const selectSetProductDrawer = (state: UiStore) =>
  state.setProductDrawer;
