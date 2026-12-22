import type { DatePickerProps } from "@/types/components/ui/calendar";
import type { AdminListText } from "@/types/components/shared/admin-list";

export type FilterOption = { value: string; label: string };

export type ListFilter =
  | { kind: "search"; name: string; label: string }
  | { kind: "select"; name: string; label: string; options: FilterOption[] }
  | {
      kind: "date";
      name: string;
      label: string;
      placeholder: string;
      labels: DatePickerProps["labels"];
    };

export type FilterBarProps = {
  filters: readonly ListFilter[];
  t: AdminListText;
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
