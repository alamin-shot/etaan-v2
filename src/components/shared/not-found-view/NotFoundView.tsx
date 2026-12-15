import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// The storefront 404 content (shared ErrorView, §15.3) in the visitor's language. Used by
// (shop)/not-found.tsx and the static 404 page the proxy serves (D-181). Products rail: M4 (D-142).
export async function NotFoundView() {
  const t = await getDictionary("errors");
  return (
    <ErrorView
      title={t.notFoundTitle}
      description={t.notFoundText}
      action={<Button href={"/"}>{t.home}</Button>}
    />
  );
}
