import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// The storefront 404 content (shared ErrorView, §15.3) in the visitor's language. Used by
// [locale]/not-found.tsx and the static 404 page the proxy serves (D-181). Products rail: M4 (D-142).
export async function NotFoundView() {
  const locale = await getLocale();
  const t = await getDictionary(locale, "errors");
  return (
    <ErrorView
      title={t.notFoundTitle}
      description={t.notFoundText}
      action={<Button href={`/${locale}`}>{t.home}</Button>}
    />
  );
}
