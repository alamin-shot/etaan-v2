"use client";

import { LazyStockDrawer } from "@/components/shared/admin/product/LazyStockDrawer";
import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { fill } from "@/lib/text/fill";
import type { StockButtonProps } from "@/types/components/pages/admin-stock";

// "Edit stock" of one product.
export function StockButton(props: StockButtonProps) {
  const { open, onOpen, onClose } = useDisclosure();
  const { product, t } = props;
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={onOpen}
        aria-label={fill(t.editNamed, { name: product.name })}
      >
        {t.edit}
      </Button>
      {open ? <LazyStockDrawer {...props} open onClose={onClose} /> : null}
    </>
  );
}
