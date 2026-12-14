import Link from "next/link";

import { TabIndicator } from "./TabIndicator";
import { tabClasses, tabListClasses } from "./tab-classes";
import { cn } from "@/lib/cn";
import type { TabLinksProps } from "@/types/components/ui/tabs";

// Tabs whose state lives in the URL (§13.1): real, crawlable links; the current one has aria-current.
// Pair with TabLinksPanel for the sliding content. The underline slides while the row stays mounted
// (same page, changed search params); a full route change remounts it.
export function TabLinks<T extends string>({
  label,
  items,
  value,
  variant = "underline",
  className,
}: TabLinksProps<T>) {
  return (
    <nav aria-label={label} className={cn(tabListClasses[variant], className)}>
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          scroll={false}
          aria-current={item.id === value ? "page" : undefined}
          className={tabClasses[variant]}
        >
          {item.label}
        </Link>
      ))}
      {variant === "underline" ? <TabIndicator value={value} /> : null}
    </nav>
  );
}
