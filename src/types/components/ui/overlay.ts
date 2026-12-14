import type { ReactElement, ReactNode, RefObject } from "react";

import type {
  CLOSE_POSITIONS,
  DRAWER_SIDES,
  MODAL_VARIANTS,
  TOOLTIP_SIDES,
} from "@/constants/ui/variants";
import type { PopoverPlacement } from "@/types/hooks/overlay";

export type DialogBaseProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Translated name of the close button. */
  closeLabel: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export type ModalVariant = (typeof MODAL_VARIANTS)[number];

export type ModalProps = DialogBaseProps & { variant?: ModalVariant };

export type DrawerSide = (typeof DRAWER_SIDES)[number];

export type ClosePosition = (typeof CLOSE_POSITIONS)[number];

export type DrawerProps = DialogBaseProps & {
  side?: DrawerSide;
  /** "start": ✕ first, in a row as tall as the site header, so it replaces the ☰ button (D-209). */
  closePosition?: ClosePosition;
};

export type DialogHeaderProps = Pick<
  DialogBaseProps,
  "title" | "closeLabel" | "onClose"
> & {
  titleId: string;
  closePosition?: ClosePosition;
};

export type PopoverProps = {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  placement?: PopoverPlacement;
  matchWidth?: boolean;
  id?: string;
  /** Set for dialog-like or menu panels; leave out when the content has its own role (Select). */
  role?: "dialog" | "menu";
  label?: string;
  children: ReactNode;
  className?: string;
};

export type TooltipSide = (typeof TOOLTIP_SIDES)[number];

export type TooltipProps = {
  content: string;
  side?: TooltipSide;
  /** One focusable element; it gets aria-describedby. */
  children: ReactElement<{ "aria-describedby"?: string }>;
};
