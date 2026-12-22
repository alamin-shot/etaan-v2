import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { DropdownItemViewProps } from "@/types/components/ui/menu";

const itemClasses =
  "flex min-h-11 w-full items-center gap-3 px-4 text-left text-sm hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:-outline-offset-2";

export function DropdownItemView({ item, onChoose }: DropdownItemViewProps) {
  const content = (
    <>
      {item.icon ? <Icon name={item.icon} size={16} /> : null}
      {item.label}
    </>
  );

  const className = cn(itemClasses, item.danger && "text-danger");

  if (item.href) {
    return (
      <Link
        role="menuitem"
        tabIndex={-1}
        href={item.href}
        onClick={onChoose}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      role="menuitem"
      tabIndex={-1}
      type="button"
      onClick={onChoose}
      className={className}
    >
      {content}
    </button>
  );
}
