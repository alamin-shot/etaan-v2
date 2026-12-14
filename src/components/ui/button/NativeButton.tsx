import { buttonClasses } from "./button-classes";
import { ButtonContent } from "./ButtonContent";
import type { ButtonAsButtonProps } from "@/types/components/ui/button";

export function NativeButton({
  variant = "primary",
  size = "md",
  fullWidth = false,
  iconLeft,
  iconRight,
  loading = false,
  loadingLabel,
  className,
  children,
  type = "button",
  disabled,
  ...buttonProps
}: ButtonAsButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonProps}
    >
      <ButtonContent
        iconLeft={iconLeft}
        iconRight={iconRight}
        loading={loading}
        loadingLabel={loadingLabel}
      >
        {children}
      </ButtonContent>
    </button>
  );
}
