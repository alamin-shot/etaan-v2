"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useQuickAddTrigger } from "@/hooks/cart/use-quick-add-trigger";
import type { QuickAddTriggerProps } from "@/types/components/features/cart";

// The card's "+" (D-138): opens the one shared size sheet. It sits above the card's link.
export function QuickAddTrigger({ target, label }: QuickAddTriggerProps) {
  const open = useQuickAddTrigger();
  return (
    <IconButton
      label={label}
      icon={<Icon name="plus" />}
      size="sm"
      variant="secondary"
      aria-haspopup="dialog"
      className="absolute end-2 bottom-2 z-10"
      onClick={() => open(target)}
    />
  );
}
