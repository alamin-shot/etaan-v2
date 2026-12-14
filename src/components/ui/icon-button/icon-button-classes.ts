import {
  buttonBaseClasses,
  buttonVariantClasses,
  iconButtonSizeClasses,
} from "@/components/ui/button/button-classes";
import { cn } from "@/lib/cn";
import type { ButtonVariant } from "@/types/components/ui/button";
import type { Size } from "@/types/components/ui/shared";

export function iconButtonClasses(
  variant: ButtonVariant = "ghost",
  size: Size = "md",
  className?: string,
) {
  return cn(
    buttonBaseClasses,
    buttonVariantClasses[variant],
    iconButtonSizeClasses[size],
    "px-0",
    className,
  );
}
