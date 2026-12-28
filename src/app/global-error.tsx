"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import { useErrorContent } from "@/hooks/i18n/use-error-content";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

import "@/styles/globals.css";

// Replaces the root layout when it fails, so it renders its own html and body (§4.6).
export default function GlobalError(props: ErrorBoundaryProps) {
  const { title, text, button, onClick } = useErrorContent(props);
  return (
    <html lang="en">
      <body className="bg-bg text-fg">
        <main>
          <ErrorView
            title={title}
            description={text}
            action={<Button onClick={onClick}>{button}</Button>}
          />
        </main>
      </body>
    </html>
  );
}
