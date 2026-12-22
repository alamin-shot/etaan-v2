import { matchPath } from "@/lib/routing/match-api-path";
import type {
  RouteParams,
  ServerRoute,
} from "@/types/server-functions/server-call";

const hasSlash = (pattern: string, params: RouteParams) =>
  Object.entries(params).some(
    ([name, value]) => pattern.includes(`:${name}`) && value.includes("/"),
  );

// The first row for this method and path, with its params. A single segment never holds a "/"
// (an encoded one is refused), and a badly encoded path matches nothing.
export function findRoute(
  routes: readonly ServerRoute[],
  method: string,
  path: string,
) {
  try {
    for (const route of routes) {
      if (route.method !== method) continue;
      const params = matchPath(route.pattern, path);
      if (params && !hasSlash(route.pattern, params)) return { route, params };
    }
  } catch {
    return null;
  }
  return null;
}
