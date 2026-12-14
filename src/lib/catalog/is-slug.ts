const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Slugs and ids that go into a backend URL path: lowercase words and dashes only, so a value
// from the URL can never change the backend path ("../", "?", encoded slashes).
export function isSlug(value: string) {
  return value.length <= 120 && SLUG.test(value);
}

// "men" or "men/shirts": one to three slug segments.
export function isCategoryPath(value: string) {
  const segments = value.split("/");
  return segments.length <= 3 && segments.every(isSlug);
}
