// "/catalog/products/:slug" or "/catalog/categories/*path" against a request path → params or null.
// Used by the mock router and the Server Function route tables.
export function matchPath(pattern: string, path: string) {
  const want = pattern.split("/").filter(Boolean);
  const got = path.split("/").filter(Boolean);
  const params: Record<string, string> = {};
  for (const [index, part] of want.entries()) {
    if (part.startsWith("*")) {
      const rest = got.slice(index);
      if (rest.length === 0) return null;
      params[part.slice(1)] = rest.map(decodeURIComponent).join("/");
      return params;
    }
    const segment = got[index];
    if (segment === undefined) return null;
    if (part.startsWith(":"))
      params[part.slice(1)] = decodeURIComponent(segment);
    else if (part !== segment) return null;
  }
  return got.length === want.length ? params : null;
}
