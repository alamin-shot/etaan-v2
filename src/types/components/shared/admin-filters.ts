import type { ReactNode } from "react";

import type { DatePickerProps } from "@/types/components/ui/calendar";
import type { AdminListText } from "@/types/components/shared/admin-list";
import type { ListParamsState } from "@/types/hooks/admin-list";

export type FilterOption = { value: string; label: string };

export type ListFilter =
  | { kind: "search"; name: string; label: string }
  | {
      kind: "select";
      name: string;
      label: string;
      options: FilterOption[];
      /** The choice that means "not set", when it isn't "All" (a default order). */
      none?: string;
    }
  | {
      kind: "date";
      name: string;
      label: string;
      placeholder: string;
      labels: DatePickerProps["labels"];
    };

export type FilterBarProps = {
  filters: readonly ListFilter[];
  /** Rarely used: behind "More filters". */
  more?: readonly ListFilter[];
  t: AdminListText;
};

export type FilterFieldsProps = {
  filters: readonly ListFilter[];
  list: ListParamsState;
  /** The choice that means "no filter". */
  all: string;
  children?: ReactNode;
};

export type MoreFiltersProps = {
  filters: readonly ListFilter[];
  more: readonly ListFilter[];
  list: ListParamsState;
  t: AdminListText;
  /** "Clear filters". */
  children: ReactNode;
};

export type FilterControlProps = {
  filter: ListFilter;
  value: string;
  onChange: (value: string) => void;
  /** The choice that means "no filter". */
  all: string;
};

export type SearchFilterProps = {
  name: string;
  label: string;
  initial: string;
  onCommit: (value: string) => void;
};
