import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  KeyboardEvent,
  ReactNode,
  RefObject,
} from "react";

import type { IconName } from "@/types/components/ui/icon";

import type { Size } from "@/types/components/ui/shared";

export type FieldShellProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  /** Visually hides the label (still read by screen readers). */
  hideLabel?: boolean;
  required?: boolean;
  children: ReactNode;
  className?: string;
};

// Includes `ref` (React 19 prop) so react-hook-form register() can attach to the input.
export type InputProps = Omit<ComponentProps<"input">, "size" | "prefix"> & {
  label: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
  size?: Size;
};

export type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  label: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
  /** Shows "used / max" when `value` and `maxLength` are given. */
  showCounter?: boolean;
};

export type FieldTriggerProps = {
  ref: RefObject<HTMLButtonElement | null>;
  id: string;
  listId: string;
  open: boolean;
  disabled?: boolean;
  hint?: string;
  error?: string;
  text: string;
  isPlaceholder: boolean;
  onClick: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void;
  /** Popup type for aria-haspopup (listbox for Select, dialog for DatePicker). */
  popupRole?: "listbox" | "dialog";
  icon?: IconName;
};
