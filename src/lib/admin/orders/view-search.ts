// The filters of an address without the page and the search text, which can be a phone number.
export function viewSearch(params: URLSearchParams) {
  const kept = new URLSearchParams(params);
  kept.delete("page");
  kept.delete("panel");
  kept.delete("q");
  kept.sort();
  return kept.toString();
}
