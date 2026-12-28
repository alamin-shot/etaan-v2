"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { useAdminErrorText } from "@/hooks/admin/use-admin-error-text";
import { useErrorContent } from "@/hooks/i18n/use-error-content";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

// The admin error boundary's content (§4.6): the shared ErrorView with the admin text.
export function AdminErrorView(props: ErrorBoundaryProps) {
  const { title, text, button, onClick } = useErrorContent(
    props,
    useAdminErrorText(),
  );
  return (
    <ErrorView
      title={title}
      description={text}
      action={<Button onClick={onClick}>{button}</Button>}
    />
  );
}
