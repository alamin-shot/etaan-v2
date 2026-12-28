"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { useErrorContent } from "@/hooks/i18n/use-error-content";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

// Thin wrapper (§4.6) around the shared ErrorView.
export default function ErrorBoundary(props: ErrorBoundaryProps) {
  const { title, text, button, onClick } = useErrorContent(props);
  return (
    <ErrorView
      title={title}
      description={text}
      action={<Button onClick={onClick}>{button}</Button>}
    />
  );
}
