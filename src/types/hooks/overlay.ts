import type { RefObject } from "react";

export type Disclosure = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
};

export type PopoverPlacement =
  "bottom-start" | "bottom-end" | "top-start" | "top-end";

export type AnchoredPopoverOptions = {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  placement?: PopoverPlacement;
  /** Match the anchor's width (Select). */
  matchWidth?: boolean;
};
