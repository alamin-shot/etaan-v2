import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import type { SuggestedCategoriesProps } from "@/types/components/features/search";

// Matching categories; the audience in front tells "Men / Shirts" from "Juniors / Shirts".
export function SuggestedCategories({
  title,
  locale,
  items,
}: SuggestedCategoriesProps) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="border-b border-border-strong pb-2 text-sm font-bold caps">
        {title}
      </h2>
      <ul className="pt-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={`/${locale}${item.href}`}
              className="flex min-h-11 items-center gap-2 text-sm hover:underline"
            >
              <Icon name="search" size={16} />
              <span>
                {item.parentName ? `${item.parentName} / ` : null}
                <b>{item.name}</b>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
