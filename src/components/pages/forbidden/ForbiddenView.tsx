import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// 403 (D-087, D-246): proxy.ts serves this page with status 403.
export async function ForbiddenView() {
  const t = await getDictionary("auth");
  return (
    <ErrorView
      title={t.forbiddenTitle}
      action={<Button href="/">{t.goHome}</Button>}
    />
  );
}
