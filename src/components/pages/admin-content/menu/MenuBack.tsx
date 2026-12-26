"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import type { MenuBackProps } from "@/types/components/pages/admin-shop-menu";

const service = () => import("@/services/admin/shop-menu");

// Undoes the last save of this part.
export function MenuBack({ part, t, ui }: MenuBackProps) {
  return (
    <div>
      <ConfirmAction
        {...t.back}
        work={async () => (await service()).menuBack(part.id, part.version)}
        problems={t.problems}
        ui={ui}
      />
    </div>
  );
}
