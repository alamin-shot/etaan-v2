import { z } from "zod";

import type { NextRequest } from "next/server";
import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";
import type { CatalogItemCheck } from "@/types/proxy/catalog-item";

const TIMEOUT_MS = 3_000;
const movedSchema = z.object({
  redirectTo: z
    .string()
    .regex(/^\/(p\/[a-z0-9-]+|c\/[a-z0-9-]+(\/[a-z0-9-]+){0,2})$/),
});

// /c/<path> or /p/<slug> that is not in the catalogue (D-219), or a product's former slug (308,
// D-262). Asks our own /api/catalog-exists, because cached data is not available inside the
// proxy. Any doubt (timeout, backend down) counts as "exists": an outage must never turn real
// pages into 404s. Nothing is remembered between requests: every proxy instance asks each time,
// so a changed web address answers 308 everywhere at once (plan 19).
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
  try {
    const response = await fetch(
      new URL(`/api/catalog-exists/${kind}/${path}`, request.url),
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (response.status === 404) return { kind: "missing" };
    if (response.status === 200) {
      const moved = movedSchema.safeParse(await response.json());
      if (moved.success) return { kind: "moved", to: moved.data.redirectTo };
    }
  } catch {
    return { kind: "exists" };
  }
  return { kind: "exists" };
}
