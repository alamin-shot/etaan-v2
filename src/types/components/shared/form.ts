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
  /** Shown inside the field before / after the text (e.g. "+880", a show-password button). */
  prefix?: ReactNode;
  suffix?: ReactNode;
} & Pick<
  ComponentProps<"input">,
  "inputMode" | "enterKeyHint" | "onInput" | "maxLength"
>;

export type CheckboxFieldProps = {
  name: string;
  label: ReactNode;
  className?: string;
};

// Password with a show/hide button (eye icon, D-203); the button labels are translated.
export type PasswordFieldProps = Omit<TextFieldProps, "type" | "suffix"> & {
  showPasswordLabel: string;
  hidePasswordLabel: string;
};

// Bangladesh mobile number with the visible +880 prefix (D-091).
export type PhoneFieldProps = Omit<
  TextFieldProps,
  "type" | "prefix" | "inputMode" | "autoComplete"
> & { prefix: string };

// The 6-digit SMS code: numeric keyboard and SMS autofill (`one-time-code`, D-230).
export type OtpFieldProps = Omit<
  TextFieldProps,
  "type" | "inputMode" | "autoComplete" | "maxLength"
>;

// The message line under a form: an error (alert) or a done/info text (status).
export type FormAlertProps = {
  tone: "error" | "info";
  children: ReactNode;
  className?: string;
};

export type FormField = {
  field: ReturnType<UseFormReturn["register"]>;
  error?: string;
};

export type EmailActionFieldsProps = {
  form: UseFormReturn<{ email: string }>;
  onSubmit: SubmitHandler<{ email: string }>;
  done: boolean;
  emailLabel: string;
  submitLabel: string;
  busyLabel: string;
  doneText: string;
};
