"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import { useGoTo } from "@/hooks/admin/common/use-go-to";
import { collectionsHref } from "@/lib/admin/products/product-tools-href";
import type { DeleteCollectionProps } from "@/types/components/pages/admin-product-tools";

const service = () => import("@/services/admin/product-tools");

// Refused while a product row of the home page shows it.
export function DeleteCollection({ id, t, ui }: DeleteCollectionProps) {
  const toList = useGoTo(collectionsHref());
  return (
    <div>
      <ConfirmAction
        {...t.delete}
        variant="danger"
        work={async () => (await service()).deleteCollection(id)}
        onDone={toList}
        problems={t.problems}
        ui={ui}
      />
    </div>
  );
}
