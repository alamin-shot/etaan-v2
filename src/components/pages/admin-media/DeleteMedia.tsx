"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import type { DeleteMediaProps } from "@/types/components/pages/admin-media";

const service = () => import("@/services/admin/media");

export function DeleteMedia({ id, t, ui }: DeleteMediaProps) {
  return (
    <ConfirmAction
      {...t.delete}
      work={async () => (await service()).deleteMedia(id)}
      problems={t.problems}
      ui={ui}
    />
  );
}
