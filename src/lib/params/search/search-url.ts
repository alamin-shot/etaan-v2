// "/search?q=blue+jeans"; without text the plain search page.
export function searchUrl(text?: string) {
  const path = `/search` as const;
  return text ? (`${path}?${new URLSearchParams({ q: text })}` as const) : path;
}
