import Link from "next/link";

import { cn } from "@/lib/cn";
import type { NavLinkProps } from "@/types/components/layout/navigation";

// Plain text link for header, menu and footer navigation: hover dims to 70% (teach-back §3).
export function NavLink<T extends string>({
  href,
  children,
  className,
  ...rest
}: NavLinkProps<T>) {
  return (
    <Link
      href={href}
      className={cn(
        "transition-opacity duration-(--duration-fast) hover:opacity-70",
        className,
      )}
      {...rest}
    >
      {children}
    </Link>
  );
}
