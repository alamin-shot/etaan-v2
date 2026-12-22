import type { RefObject } from "react";

export type KeyPress = { key: string; preventDefault: () => void };

// useRowMenu: one menu for a whole table; `row` stays set while the menu fades out.
export type RowMenuState<T> = {
  row: T | null;
  open: boolean;
  toggle: (row: T, button: HTMLButtonElement) => void;
  close: () => void;
  closeAndReturn: () => void;
  anchorRef: RefObject<HTMLButtonElement | null>;
  menuRef: RefObject<HTMLDivElement | null>;
  onMenuKeyDown: (event: KeyPress) => void;
};
