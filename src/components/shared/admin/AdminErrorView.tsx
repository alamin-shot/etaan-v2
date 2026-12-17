"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { useAdminErrorText } from "@/hooks/admin/use-admin-error-text";
import type { AdminErrorViewProps } from "@/types/components/shared/admin";

// The admin error boundary's content (§4.6): the shared ErrorView with the admin text.
export function AdminErrorView({ onRetry }: AdminErrorViewProps) {
  const t = useAdminErrorText();
  return (
    <ErrorView
      title={t.errorHeading}
      description={t.errorText}
      action={<Button onClick={onRetry}>{t.retry}</Button>}
    />
  );
}
