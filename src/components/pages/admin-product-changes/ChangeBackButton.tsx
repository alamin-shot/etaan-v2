"use client";

import { Button } from "@/components/ui/button";
import { useChangeBack } from "@/hooks/admin/products/use-change-back";
import { fill } from "@/lib/text/fill";
import type { ChangeBackButtonProps } from "@/types/components/pages/admin-product-changes";

// Undoes one change to many products.
export function ChangeBackButton({
  id,
  name,
  failed,
  t,
}: ChangeBackButtonProps) {
  const { pending, changeBack } = useChangeBack(t, failed);
  return (
    <Button
      size="sm"
      variant="outline"
      loading={pending}
      aria-label={fill(t.goBackNamed, { name })}
      onClick={() => changeBack(id)}
    >
      {t.goBack}
    </Button>
  );
}
