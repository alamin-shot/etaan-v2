import type { ComponentProps, HTMLInputTypeAttribute, ReactNode } from "react";

import type {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

export type FormProps<T extends FieldValues> = {
  form: UseFormReturn<T>;
  /** Leave out while the form is not connected yet: submitting then does nothing. */
  onSubmit?: SubmitHandler<T>;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  role?: "search";
  /** Where the browser sends the form before JavaScript is ready (GET forms only). */
  action?: string;
};

export type TextFieldProps = {
  name: string;
  label: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
  hideLabel?: boolean;
  required?: boolean;
  className?: string;
} & Pick<ComponentProps<"input">, "inputMode" | "enterKeyHint" | "onInput">;

export type FormField = {
  field: ReturnType<UseFormReturn["register"]>;
  error?: string;
};
