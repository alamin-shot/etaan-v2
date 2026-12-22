"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useCartCount } from "@/hooks/cart/use-cart-count";
import { countText } from "@/lib/text/count-text";
import { formatNumber } from "@/lib/text/format-number";
import type { CartBagButtonProps } from "@/types/components/features/cart";

// Header bag (L5): opens the bag drawer. The count badge sits over the icon, so showing it never moves anything (D-280).
export function CartBagButton({
  label,
  countOne,
  countMany,
}: CartBagButtonProps) {
  const { count, openDrawer } = useCartCount();
  const shown = count !== null && count > 0;
  return (
    <span className="relative inline-flex">
      <IconButton
        aria-haspopup="dialog"
        label={
          shown ? `${label}, ${countText(count, countOne, countMany)}` : label
        }
        icon={<Icon name="bag" />}
        onClick={openDrawer}
      />
      {shown ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-0.5 top-0.5 flex min-w-5 items-center justify-center rounded-full bg-fg px-1 text-xs leading-5 text-bg"
        >
          {count > 99 ? "99+" : formatNumber(count)}
        </span>
      ) : null}
    </span>
  );
}
