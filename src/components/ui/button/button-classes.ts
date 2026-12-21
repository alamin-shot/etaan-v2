import { cn } from "@/lib/cn";
import type {
  ButtonClassOptions,
  ButtonVariant,
} from "@/types/components/ui/button";
import type { Size } from "@/types/components/ui/shared";

// Shared by Button and IconButton so both always look the same.
export const buttonBaseClasses =
  "relative inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-medium caps select-none " +
  "transition-colors duration-(--duration-fast) ease-out " +
  "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 " +
  "aria-busy:cursor-wait aria-busy:opacity-100";

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary/85",
  secondary: "bg-bg-subtle text-fg hover:bg-border",
  outline:
    "border border-border-strong bg-transparent text-fg hover:bg-bg-subtle",
  ghost: "bg-transparent text-fg hover:bg-bg-subtle",
  link: "h-auto bg-transparent px-0 text-fg underline underline-offset-4 hover:no-underline",
  danger: "bg-danger text-fg-inverse hover:bg-danger/85",
};

export const buttonSizeClasses: Record<Size, string> = {
  sm: "h-9 px-3 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
};

export const iconButtonSizeClasses: Record<Size, string> = {
  sm: "size-9",
  md: "size-11",
  lg: "size-12",
};

export function buttonClasses({
  variant,
  size,
  fullWidth,
  className,
}: ButtonClassOptions) {
  return cn(
    buttonBaseClasses,
    buttonSizeClasses[size],
    buttonVariantClasses[variant],
    fullWidth && "w-full",
    className,
  );
}
