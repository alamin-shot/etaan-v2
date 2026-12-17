import type { TextFieldProps } from "@/types/components/shared/form";

// Password with a show/hide button; the button names come from the page's text.
export type PasswordFieldProps = Omit<TextFieldProps, "type" | "suffix"> & {
  showText: string;
  hideText: string;
};
