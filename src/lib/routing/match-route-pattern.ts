// Does "a/b/c" (path after the locale, no leading or trailing slash) match a pattern from
// config/routes/route-patterns.ts? Pure function, unit tested.
export function matchRoutePattern(path: string, pattern: string) {
  const parts = path === "" ? [] : path.split("/");
  const tokens = pattern === "" ? [] : pattern.split("/");
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i] ?? "";
    const part = parts[i];
    if (token === "*") return parts.length > i && parts.slice(i).every(Boolean);
    if (part === undefined || part === "") return false;
    if (token.startsWith(":")) continue;
    if (token.startsWith("(")) {
      if (!token.slice(1, -1).split("|").includes(part)) return false;
      continue;
    }
    if (token !== part) return false;
  }
  return parts.length === tokens.length;
}
