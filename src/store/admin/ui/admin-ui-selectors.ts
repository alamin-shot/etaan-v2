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

export const selectShortcuts = (state: AdminUiStore) => ({
  on: state.shortcuts,
  open: state.shortcutsOpen,
  setOn: state.setShortcuts,
  setOpen: state.setShortcutsOpen,
});

export const selectSelection = (state: AdminUiStore) => state.selection;

export const selectToggleSelected = (state: AdminUiStore) =>
  state.toggleSelected;

export const selectSetSelection = (state: AdminUiStore) => state.setSelection;

export const selectDensity = (state: AdminUiStore) => state.density;

export const selectSetDensity = (state: AdminUiStore) => state.setDensity;

export const selectThemeChoice = (state: AdminUiStore) => state.themeChoice;

export const selectSetThemeChoice = (state: AdminUiStore) =>
  state.setThemeChoice;

export const selectNotice = (state: AdminUiStore) => state.notice;

export const selectSetNotice = (state: AdminUiStore) => state.setNotice;

export const selectItemProblems = (state: AdminUiStore) => state.itemProblems;

export const selectSetItemProblems = (state: AdminUiStore) =>
  state.setItemProblems;
