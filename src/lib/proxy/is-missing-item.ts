import type { NextRequest } from "next/server";

import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";

const KNOWN_MS = 60_000;
const MAX_KNOWN = 5_000;
const TIMEOUT_MS = 3_000;

// Items that existed a moment ago skip the lookup. Only a shortcut: "missing" is never remembered,
// so a newly created item works at once; an archived one gets its 404 within a minute.
const knownUntil = new Map<string, number>();

// /<locale>/c/<path> or /<locale>/p/<slug> that is not in the catalogue (D-219). Asks our own
// /api/catalog-exists, because cached data is not available inside the proxy. Any doubt (timeout,
// backend down) counts as "exists": an outage must never turn real pages into 404s.
export async function isMissingItem(request: NextRequest) {
  const [, , kind, ...rest] = request.nextUrl.pathname
    .replace(/\/+$/, "")
    .split("/");
  if (kind !== "c" && kind !== "p") return false;
  const path = rest.join("/");
  if (!(kind === "c" ? isCategoryPath(path) : isSlug(path))) return true;
  const key = `${kind}/${path}`;
  if ((knownUntil.get(key) ?? 0) > Date.now()) return false;
  try {
    const { status } = await fetch(
      new URL(`/api/catalog-exists/${key}`, request.url),
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (status === 404) {
      knownUntil.delete(key);
      return true;
    }
    if (status === 204) {
      if (knownUntil.size >= MAX_KNOWN) knownUntil.clear();
      knownUntil.set(key, Date.now() + KNOWN_MS);
    }
  } catch {
    return false;
  }
  return false;
}
