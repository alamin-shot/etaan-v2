import {
  ROOT_PATHS,
  STOREFRONT_ROUTE_PATTERNS,
} from "@/config/routes/route-patterns";
import { matchRoutePattern } from "@/lib/routing/match-route-pattern";
import { isLocale } from "@/lib/i18n/is-locale";

// "known" = a real route; "root" = robots/sitemap/llms/api (not ours to judge); "unknown" = 404 (D-181).
export function classifyPath(pathname: string): "known" | "root" | "unknown" {
  const segments = pathname.replace(/^\/+|\/+$/g, "").split("/");
  const [first = "", ...rest] = segments;
  if (ROOT_PATHS.some((root) => root === first)) return "root";
  if (!isLocale(first)) return "unknown";
  const path = rest.join("/");
  return STOREFRONT_ROUTE_PATTERNS.some((pattern) =>
    matchRoutePattern(path, pattern),
  )
    ? "known"
    : "unknown";
}
