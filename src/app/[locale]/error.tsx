"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { useErrorMessages } from "@/hooks/i18n/use-error-messages";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

// Thin wrapper (§4.6) around the shared ErrorView.
export default function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  const { t } = useErrorMessages();
  return (
    <ErrorView
      title={t.errorTitle}
      description={t.errorText}
      action={<Button onClick={() => retry()}>{t.retry}</Button>}
    />
  );
}
