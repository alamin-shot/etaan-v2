import type { ChangeEvent } from "react";

import type { TextareaProps } from "@/types/components/ui/field";
import type { RadioGroupProps } from "@/types/components/ui/choice";
import type { SelectProps } from "@/types/components/ui/menu";

// A custom Select wired to <Form>. `nullable`: the "" option stores null (e.g. "Not set").
export type SelectFieldProps = Omit<
  SelectProps,
  "value" | "onChange" | "error" | "name"
> & { name: string; nullable?: boolean };

export type RadioGroupFieldProps = Omit<
  RadioGroupProps,
  "value" | "onChange" | "error"
>;

export type FormSelectField = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

// A Textarea wired to <Form>; `maxLength` + `showCounter` show "used / max".
export type TextareaFieldProps = Omit<
  TextareaProps,
  "value" | "onChange" | "onBlur" | "error" | "name"
> & { name: string };

export type FormTextareaField = {
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur: () => void;
  error?: string;
};
