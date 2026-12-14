import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { PUBLIC_READ_ROUTES } from "@/lib/api-proxy/public-read-routes";
import { queryFromUrl } from "@/lib/api-proxy/query-from-url";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { callDataSourceWithMeta } from "@/lib/data-source/call-data-source-with-meta";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { matchPath } from "@/lib/routing/match-api-path";

const SEGMENT = /^[a-z0-9-]{1,120}$/;

// GET /api/<path>: allow-listed public reads only, forwarded through the data source (mock or real,
// decided only in the resolver) and checked against the contract before reaching the browser.
export async function forwardPublicRead(
  request: NextRequest,
  segments: string[],
) {
  const requestId = requestIdOf(request.headers);
  const route = segments.every((segment) => SEGMENT.test(segment))
    ? PUBLIC_READ_ROUTES.find((item) =>
        matchPath(item.pattern, `/${segments.join("/")}`),
      )
    : undefined;
  if (!route) return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  const query = queryFromUrl(request.nextUrl.searchParams);
  if (!query)
    return jsonErrorOf(422, "VALIDATION_FAILED", "Invalid request.", requestId);
  if (route.limit) {
    const limit = await rateLimit(
      RATE_LIMITS[route.limit],
      clientIp(request.headers),
    );
    if (!limit.allowed) {
      return tooManyRequests(limit.retryAfterSeconds, requestId);
    }
  }
  const dataRequest = {
    method: "GET" as const,
    path: `/${segments.join("/")}` as const,
    query,
    headers: forwardHeaders(request, requestId),
  };
  const result = route.meta
    ? await callDataSourceWithMeta(dataRequest, route.data, route.meta)
    : await callDataSource(dataRequest, route.data);
  return result.ok
    ? jsonData(result.data, result.meta, requestId)
    : jsonError(result.error, requestId);
}
