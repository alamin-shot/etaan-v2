import "server-only";

import { revalidateTag } from "next/cache";

import { isImmediateTag } from "@/lib/cache/is-immediate-tag";

// Refresh shop caches by tag (D-153): money, stock and "does it exist" tags expire at once (no
// visitor sees one more stale copy, D-219); content tags always refresh in the background
// ('max'). Never expire content tags at once: next 16.4.6 then fails to render every page that
// reads them, and `nav` is in the shared layout (D-265, watch list).
export function refreshTags(tags: readonly string[]) {
  for (const tag of new Set(tags)) {
    revalidateTag(tag, isImmediateTag(tag) ? { expire: 0 } : "max");
  }
}
