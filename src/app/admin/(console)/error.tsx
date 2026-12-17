"use client";

import { AdminErrorView } from "@/components/shared/admin";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

// Thin wrapper (§4.6) around the shared admin error view.
export default function AdminConsoleError({ retry }: ErrorBoundaryProps) {
  return <AdminErrorView onRetry={retry} />;
}
