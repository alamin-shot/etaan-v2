import Link from "next/link";

import { StatTile } from "./StatTile";
import { formatNumber } from "@/lib/text/format-number";
import type { StatLinksProps } from "@/types/components/shared/admin";

// Four real counts above a list (D-273 Q8); each opens the list it counted. The one being shown is
// marked.
export function StatLinks({ cards, current }: StatLinksProps) {
  return (
    <ul className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map(({ href, count, ...card }) => (
        <li key={card.icon}>
          <Link
            href={href}
            aria-current={href === current ? "true" : undefined}
            className="stat-card-link block h-full rounded-card"
          >
            <StatTile {...card} value={formatNumber(count)} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
