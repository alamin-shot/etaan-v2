"use client";

import { AdminErrorView } from "@/components/shared/admin/AdminErrorView";
import type { ErrorBoundaryProps } from "@/types/components/error-boundary";

// Thin wrapper (§4.6) around the shared admin error view.
export default function AdminConsoleError(props: ErrorBoundaryProps) {
  return <AdminErrorView {...props} />;
}
