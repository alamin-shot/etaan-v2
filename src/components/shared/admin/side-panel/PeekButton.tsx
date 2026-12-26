"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { usePanel } from "@/hooks/admin/common/use-panel";
import { fill } from "@/lib/text/fill";
import type { PeekButtonProps } from "@/types/components/shared/admin-side-panel";

// The eye in a row: opens its quick view.
export function PeekButton({ id, name, t }: PeekButtonProps) {
  const panel = usePanel();
  return (
    <IconButton
      label={fill(t.open, { name })}
      icon={<Icon name="eye" size={20} />}
      variant="ghost"
      size="sm"
      className="text-fg-muted"
      onClick={() => panel.open(id)}
    />
  );
}
