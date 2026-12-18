import type { AdminListText } from "@/types/components/shared/admin-list";

export type FilterOption = { value: string; label: string };

export type ListFilter =
  | { kind: "search"; name: string; label: string }
  | { kind: "select"; name: string; label: string; options: FilterOption[] };

export type FilterBarProps = {
  filters: readonly ListFilter[];
  t: AdminListText;
};

export type SearchFilterProps = {
  name: string;
  label: string;
  initial: string;
  onCommit: (value: string) => void;
};
