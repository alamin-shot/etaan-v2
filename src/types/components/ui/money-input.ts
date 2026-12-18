import type { InputProps } from "@/types/components/ui/field";

// Value in poisha (D-029); null = empty.
export type MoneyInputProps = Omit<
  InputProps,
  "value" | "onChange" | "onBlur" | "prefix" | "type" | "defaultValue"
> & {
  value: number | null;
  onChange: (poisha: number | null) => void;
  onBlur?: () => void;
};
