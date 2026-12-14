"use client";

import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Section variant with a retry button (the button needs a click handler, so this is a client leaf).
export function ErrorRetryDemo({ more }: PreviewMoreProps) {
  return (
    <ErrorView
      variant="section"
      title={more.errorTitle}
      description={more.errorText}
      action={
        <Button variant="outline" onClick={() => undefined}>
          {more.retry}
        </Button>
      }
    />
  );
}
