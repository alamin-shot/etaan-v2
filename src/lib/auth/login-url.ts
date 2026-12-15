import { DEFAULT_LOCALE } from "@/constants/locales";
import { isLocale } from "@/lib/i18n/is-locale";
import type { LoginReason } from "@/types/auth/login";

// /{locale}/login?returnTo=<full path + query>[&reason=…] (§12.7). The locale comes from the
// current path. The login page checks returnTo again with safeReturnTo (D-234) before using it.
export function loginUrl(
  pathname: string,
  search: string,
  reason?: LoginReason,
) {
  const first = pathname.split("/")[1] ?? "";
  const locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const params = new URLSearchParams({ returnTo: `${pathname}${search}` });
  if (reason) params.set("reason", reason);
  return `/${locale}/login?${params.toString()}`;
}
