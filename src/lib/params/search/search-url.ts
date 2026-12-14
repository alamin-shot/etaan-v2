import type { Locale } from "@/types/i18n/locale";

// "/en/search?q=blue+jeans"; without text the plain search page.
export function searchUrl(locale: Locale, text?: string) {
  const path = `/${locale}/search` as const;
  return text ? (`${path}?${new URLSearchParams({ q: text })}` as const) : path;
}
