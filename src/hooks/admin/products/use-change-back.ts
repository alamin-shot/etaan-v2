"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { useActionKey } from "@/hooks/admin/common/use-action-key";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { problemText } from "@/lib/admin/problem-text";
import { fill } from "@/lib/text/fill";
import { selectPushToast } from "@/store/ui/ui-selectors";
import type { ProductChangesText } from "@/types/admin/product-changes";

const service = () => import("@/services/admin/product-changes");

// Puts products back to how they were before a change; ones changed again since stay.
export function useChangeBack(t: ProductChangesText, failed: string) {
  const router = useRouter();
  const key = useActionKey();
  const pushToast = useUiStore(selectPushToast);
  const [pending, startTransition] = useTransition();
  const run = async (id: string) => {
    const result = await (await service()).changeBack(id, key.current());
    key.settle(result);
    if (!result.ok)
      return pushToast(problemText(result.error, t.problems, failed));
    const { updated, skipped } = result.data;
    const went = fill(t.wentBack, { count: String(updated.length) });
    const stayed = fill(t.stayed, { count: String(skipped.length) });
    pushToast(skipped.length ? `${went} ${stayed}` : went);
    router.refresh();
  };
  return {
    pending,
    changeBack: (id: string) => startTransition(() => run(id)),
  };
}
