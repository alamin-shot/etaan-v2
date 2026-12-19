import { z } from "zod";

import type { NextRequest } from "next/server";
import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";
import type { CatalogItemCheck } from "@/types/proxy/catalog-item";

const KNOWN_MS = 60_000;
const MAX_KNOWN = 5_000;
const TIMEOUT_MS = 3_000;
const movedSchema = z.object({
  redirectTo: z
    .string()
    .regex(/^\/(p\/[a-z0-9-]+|c\/[a-z0-9-]+(\/[a-z0-9-]+){0,2})$/),
});

// Items that existed a moment ago skip the lookup. Only a shortcut: "missing" is never remembered,
// so a newly created item works at once; an archived one gets its 404 within a minute.
const knownUntil = new Map<string, number>();

// /c/<path> or /p/<slug> that is not in the catalogue (D-219), or a product's former slug (308,
// D-262). Asks our own /api/catalog-exists, because cached data is not available inside the
// proxy. Any doubt (timeout, backend down) counts as "exists": an outage must never turn real
// pages into 404s.
export async function checkCatalogItem(
  request: NextRequest,
): Promise<CatalogItemCheck> {
  const [, kind, ...rest] = request.nextUrl.pathname
    .replace(/\/+$/, "")
    .split("/");
  if (kind !== "c" && kind !== "p") return { kind: "exists" };
  const path = rest.join("/");
  if (!(kind === "c" ? isCategoryPath(path) : isSlug(path))) {
    return { kind: "missing" };
  }
  const key = `${kind}/${path}`;
  if ((knownUntil.get(key) ?? 0) > Date.now()) return { kind: "exists" };
  try {
    const response = await fetch(
      new URL(`/api/catalog-exists/${key}`, request.url),
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (response.status === 404) {
      knownUntil.delete(key);
      return { kind: "missing" };
    }
    if (response.status === 200) {
      const moved = movedSchema.safeParse(await response.json());
      if (moved.success) return { kind: "moved", to: moved.data.redirectTo };
    }
    if (response.status === 204) {
      if (knownUntil.size >= MAX_KNOWN) knownUntil.clear();
      knownUntil.set(key, Date.now() + KNOWN_MS);
    }
  } catch {
    return { kind: "exists" };
  }
  return { kind: "exists" };
}
