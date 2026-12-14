"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { useErrorMessages } from "@/hooks/i18n/use-error-messages";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

import "@/styles/globals.css";

// Replaces the root layout when it fails, so it renders its own html and body (§4.6).
export default function GlobalError({ retry }: ErrorBoundaryProps) {
  const { locale, t } = useErrorMessages();
  return (
    <html lang={locale}>
      <body className="bg-bg text-fg">
        <main>
          <ErrorView
            title={t.errorTitle}
            description={t.errorText}
            action={<Button onClick={() => retry()}>{t.retry}</Button>}
          />
        </main>
      </body>
    </html>
  );
}
