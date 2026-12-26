"use client";

import { Button } from "@/components/ui/button";
import { useItemActions } from "@/hooks/admin/common/use-item-actions";
import { fill } from "@/lib/text/fill";
import type { RestoreButtonProps } from "@/types/components/pages/admin-bin";

// Puts one thing back where it was.
export function RestoreButton({ item, t }: RestoreButtonProps) {
  const { pending, run } = useItemActions(item.kind, t.items);
  return (
    <Button
      size="sm"
      variant="outline"
      aria-label={fill(t.bin.restoreNamed, { name: item.name })}
      loading={pending}
      loadingLabel={t.items.working}
      onClick={() => run("restore", [item.id])}
    >
      {t.bin.restore}
    </Button>
  );
}
