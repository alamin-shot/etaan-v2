import Link from "next/link";

import { buttonClasses } from "./button-classes";
import { ButtonContent } from "./ButtonContent";
import type { ButtonAsLinkProps } from "@/types/components/ui/button";

export function ButtonLink<T extends string>({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  iconLeft,
  iconRight,
  className,
  children,
  ...anchorProps
}: ButtonAsLinkProps<T>) {
  return (
    <Link
      href={href}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...anchorProps}
    >
      <ButtonContent iconLeft={iconLeft} iconRight={iconRight}>
        {children}
      </ButtonContent>
    </Link>
  );
}
