"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { useActionKey } from "@/hooks/admin/common/use-action-key";
import { problemText } from "@/lib/admin/problem-text";
import type {
  AdminActionInput,
  AdminActionState,
} from "@/types/hooks/admin-editor";

const STALE = ["VERSION_CONFLICT", "INVALID_TRANSITION"];

// One change that isn't a whole form (block, cancel, approve). `pending` lasts until the page shows
// the new state; after "someone else changed it" the page shows the latest too.
export function useAdminAction({
  problems,
  ui,
}: AdminActionInput): AdminActionState {
  const router = useRouter();
  const key = useActionKey();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return {
    pending,
    error,
    clear: () => setError(null),
    run: (work, done, refresh = true) =>
      startTransition(async () => {
        setError(null);
        const result = await work(key.current());
        key.settle(result);
        if (!result.ok) {
          const texts = { VERSION_CONFLICT: ui.editor.stale, ...problems };
          setError(problemText(result.error, texts, ui.editor.failed));
          if (STALE.includes(result.error.code)) router.refresh();
          return;
        }
        done?.();
        if (refresh) router.refresh();
      }),
  };
}
