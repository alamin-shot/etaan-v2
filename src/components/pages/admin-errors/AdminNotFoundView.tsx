import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { ADMIN_HOME } from "@/constants/admin/routes";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Admin 404 (proxy.ts returns it with a real 404 status).
export async function AdminNotFoundView() {
  const t = await getDictionary("admin");
  return (
    <main className="admin-backdrop flex min-h-dvh flex-col justify-center">
      <ErrorView
        title={t.errors.notFoundHeading}
        action={<Button href={ADMIN_HOME}>{t.errors.goToOverview}</Button>}
      />
    </main>
  );
}
