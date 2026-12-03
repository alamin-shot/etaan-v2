"use client";

import type { ErrorBoundaryProps } from "@/app/_types/components/error-boundary";

// Thin wrapper (§4.6); the shared error view replaces this markup in milestone 1.
export default function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <main>
      <h1>Something went wrong</h1>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
