import "server-only";

import { revalidateTag } from "next/cache";

import { isImmediateTag } from "@/lib/cache/is-immediate-tag";

// Refresh shop caches by tag (D-153): money, stock and "does it exist" tags expire at once (no
// visitor sees one more stale copy, D-219); content tags refresh in the background ('max').
// `immediate` forces at-once for every tag (a newly created item).
export function refreshTags(tags: readonly string[], immediate = false) {
  for (const tag of new Set(tags)) {
    revalidateTag(
      tag,
      immediate || isImmediateTag(tag) ? { expire: 0 } : "max",
    );
  }
}
