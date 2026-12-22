import { cacheLife } from "next/cache";

import { CONTENT_LIFE } from "@/constants/cache/lifetimes";
import type { AppError } from "@/types/api/result";

// D-011, D-219: call inside a 'use cache' scope once the result is known. Successes and real
// NOT_FOUND answers keep the chosen profile (creating the item invalidates its tag, Part 7 §9).
// Other failures are kept only for seconds, so data returns as soon as the backend does.
// "minutes" (price, stock, lists) asks the backend again after a minute, "content" after five.
export function settleCacheLife(
  result: { ok: true } | { ok: false; error: AppError },
  profile: "minutes" | "content",
) {
  const settled = result.ok || result.error.code === "NOT_FOUND";
  if (!settled) cacheLife("seconds");
  else if (profile === "minutes") cacheLife("minutes");
  else cacheLife(CONTENT_LIFE);
}
