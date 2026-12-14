import type { Locale, LocalePath } from "@/types/i18n/locale";

// Same page in another language (slugs are shared, D-208): swaps only the /en ↔ /bn prefix and keeps
// the rest of the path and the query.
export function switchLocalePath(
  target: Locale,
  pathname: string,
  query = "",
): LocalePath {
  const rest = pathname.split("/").slice(2).join("/");
  if (rest) return `/${target}/${rest}${query ? `?${query}` : ""}`;
  if (query) return `/${target}?${query}`;
  return `/${target}`;
}
