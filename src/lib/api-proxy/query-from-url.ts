const MAX_KEYS = 30;
const MAX_VALUE_LENGTH = 200;

// URL search params → query object (repeated keys → string[]); null when the query is too large.
export function queryFromUrl(params: URLSearchParams) {
  const query: Record<string, string | string[]> = {};
  const keys = new Set(params.keys());
  if (keys.size > MAX_KEYS) return null;
  for (const key of keys) {
    const values = params.getAll(key);
    if (values.some((value) => value.length > MAX_VALUE_LENGTH)) return null;
    const [first = ""] = values;
    query[key] = values.length > 1 ? values : first;
  }
  return query;
}
