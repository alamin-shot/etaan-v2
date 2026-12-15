import {
  ROOT_PATHS,
  STOREFRONT_ROUTE_PATTERNS,
} from "@/config/routes/route-patterns";
import { matchRoutePattern } from "@/lib/routing/match-route-pattern";

// "known" = a real route; "root" = robots/sitemap/llms/api (not ours to judge); "unknown" = 404 (D-181).
export function classifyPath(pathname: string): "known" | "root" | "unknown" {
  const path = pathname.replace(/^\/+|\/+$/g, "");
  const first = path.split("/")[0] ?? "";
  if (ROOT_PATHS.some((root) => root === first)) return "root";
  return STOREFRONT_ROUTE_PATTERNS.some((pattern) =>
    matchRoutePattern(path, pattern),
  )
    ? "known"
    : "unknown";
}
