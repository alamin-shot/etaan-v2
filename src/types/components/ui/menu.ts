import type { Route } from "next";
import type { IconName } from "@/types/components/ui/icon";
import type { PopoverPlacement } from "@/types/hooks/overlay";

export type DropdownItem = {
  id: string;
  label: string;
  href?: Route;
  icon?: IconName;
};

export type DropdownProps = {
  label: string;
  items: readonly DropdownItem[];
  onSelect?: (id: string) => void;
  placement?: PopoverPlacement;
  className?: string;
};

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = {
  label: string;
  options: readonly SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  placeholder: string;
  name?: string;
  id?: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

export type DropdownItemViewProps = {
  item: DropdownItem;
  onChoose: () => void;
};

export type SelectOptionsProps = {
  options: readonly SelectOption[];
  value?: string;
  onChoose: (value: string) => void;
};
