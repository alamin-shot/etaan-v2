import type { ReactNode } from "react";
import type { BulkNotice } from "@/types/hooks/admin-products";
import type { TableDensity } from "@/types/components/shared/admin-list";

import type { ItemProblems } from "@/types/admin/items";
import type { Staff } from "@/types/api/admin/auth";
import type { ThemeChoice } from "@/types/theme/theme";

// `admin/session` (STATE.md): the signed-in staff member and the idle warning. Per-request
// (§10.7): created from the server's staff profile, never a module singleton. No tokens.
export type AdminSessionState = {
  staff: Staff;
  /** Seconds until the idle logout while the warning shows; null = no warning. */
  idleSecondsLeft: number | null;
};

export type AdminSessionActions = {
  setStaff: (staff: Staff) => void;
  setIdleSecondsLeft: (seconds: number | null) => void;
};

export type AdminSessionStore = AdminSessionState & AdminSessionActions;

export type AdminSessionProviderProps = { init: Staff; children: ReactNode };

// `admin/ui`: client-only shell state, no user data. `navCollapsed` and `density` persist.
export type AdminUiState = {
  navCollapsed: boolean;
  navOpen: boolean;
  paletteOpen: boolean;
  // Row height of admin tables (D-260).
  density: TableDensity;
  // Row ids ticked in the current admin list (never persisted; cleared when the list changes).
  selection: string[];
  /** Single keys such as N and /; staff can switch them off (persists). */
  shortcuts: boolean;
  /** The list of shortcuts is open. */
  shortcutsOpen: boolean;
  /** Light / Dark / System; saved under its own key, which the theme script reads (D-273). */
  themeChoice: ThemeChoice;
};

export type AdminUiActions = {
  toggleNavCollapsed: () => void;
  setNavOpen: (open: boolean) => void;
  setPaletteOpen: (open: boolean) => void;
  toggleSelected: (id: string) => void;
  setSelection: (ids: string[]) => void;
  setDensity: (density: TableDensity) => void;
  setThemeChoice: (choice: ThemeChoice) => void;
  setShortcuts: (on: boolean) => void;
  setShortcutsOpen: (open: boolean) => void;
  /** Result of the last change to the products list. */
  notice: BulkNotice | null;
  setNotice: (notice: BulkNotice | null) => void;
  /** What the last action on list rows could not do (plan 26). */
  itemProblems: ItemProblems | null;
  setItemProblems: (problems: ItemProblems | null) => void;
};

export type AdminUiStore = AdminUiState & AdminUiActions;

export type PersistedAdminUi = Pick<
  AdminUiState,
  "navCollapsed" | "density" | "shortcuts"
>;
