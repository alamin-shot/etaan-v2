import type { PRODUCT_DRAWERS } from "@/constants/catalog/product-drawers";
import type { AudienceId } from "@/types/api/content";
import type { Theme } from "@/types/theme/theme";

export type ProductDrawerId = (typeof PRODUCT_DRAWERS)[number];

// `ui` store (docs/STATE.md): theme (M1) + the ☰ menu (M2, D-208) + the open product info
// panel (M4, D-140). Toasts are added in later milestones.
export type UiState = {
  theme: Theme;
  menuOpen: boolean;
  menuAudience: AudienceId;
  productDrawer: ProductDrawerId | null;
};

export type UiActions = {
  setTheme: (theme: Theme) => void;
  openMenu: () => void;
  closeMenu: () => void;
  setMenuAudience: (audience: AudienceId) => void;
  setProductDrawer: (drawer: ProductDrawerId | null) => void;
};

export type UiStore = UiState & UiActions;
