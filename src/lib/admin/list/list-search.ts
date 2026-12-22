// The query string of an admin list view: empty filters and page 1 left out (short, shareable links).
export function listSearch(
  query: Record<string, string | number | undefined>,
  page = 1,
) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (name === "page" || value === undefined || value === "") continue;
    params.set(name, String(value));
  }
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `?${search}` : "";
}
