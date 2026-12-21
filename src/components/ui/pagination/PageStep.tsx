import Link from "next/link";

import type { PageStepProps } from "@/types/components/ui/pagination";

const classes = "flex size-11 items-center justify-center rounded-control";

// Previous/next: a link, or a disabled placeholder on the first/last page.
export function PageStep<T extends string>({
  href,
  label,
  children,
}: PageStepProps<T>) {
  if (!href) {
    return (
      <span
        aria-hidden="true"
        className={`${classes} text-fg-muted opacity-50`}
      >
        {children}
      </span>
    );
  }
  return (
    <Link
      href={href}
      aria-label={label}
      className={`${classes} hover:bg-bg-subtle`}
    >
      {children}
    </Link>
  );
}
