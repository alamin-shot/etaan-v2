import { DEFAULT_LOCALE } from "@/constants/locales";
import { isLocale } from "@/lib/i18n/is-locale";

// /{locale}/login?returnTo=<full path + query> (§12.7). The locale comes from the current path.
// The login page checks returnTo again with safeReturnTo (D-234) before using it.
export function loginUrl(pathname: string, search: string) {
  const first = pathname.split("/")[1] ?? "";
  const locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const returnTo = encodeURIComponent(`${pathname}${search}`);
  return `/${locale}/login?returnTo=${returnTo}`;
}
