"use client";

import type { ErrorBoundaryProps } from "@/app/_types/components/error-boundary";

// Must render its own html and body (§4.6); restyled with the shared error view in milestone 1.
export default function GlobalError({ retry }: ErrorBoundaryProps) {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Something went wrong</h1>
          <button type="button" onClick={() => retry()}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
