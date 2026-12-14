// Tags that must never serve one more stale copy: money and stock (D-068), and everything that can
// hold a cached "not found" (D-219), so a newly created item shows on the very next request.
const IMMEDIATE_PREFIXES = [
  "price:",
  "stock:",
  "product-slug:",
  "category:",
  "page:",
  "size-guide:",
];
const IMMEDIATE_TAGS = ["product-index", "category-index"];

export function isImmediateTag(tag: string) {
  return (
    IMMEDIATE_TAGS.includes(tag) ||
    IMMEDIATE_PREFIXES.some((prefix) => tag.startsWith(prefix))
  );
}
