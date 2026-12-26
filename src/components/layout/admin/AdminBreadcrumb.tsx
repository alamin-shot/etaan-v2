"use client";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { useAdminBreadcrumb } from "@/hooks/admin/shell/use-admin-breadcrumb";
import type { AdminNavProps } from "@/types/components/layout/admin";

// Where you are, in the top bar: "Products › Edit product". A client leaf because the shell stays
// mounted between pages; its text is still in the server HTML. On a phone only the current
// page, on one line.
export function AdminBreadcrumb({ t, items }: AdminNavProps) {
  return (
    <Breadcrumbs
      label={t.shell.breadcrumb}
      items={useAdminBreadcrumb(items, t)}
      separator="chevron"
      className="max-sm:truncate max-sm:[&_[aria-hidden]]:hidden max-sm:[&_li]:block max-sm:[&_li]:truncate max-sm:[&_li:not(:last-child)]:hidden max-sm:[&_ol]:block"
    />
  );
}
