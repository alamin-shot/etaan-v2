"use client";

import { usePathname } from "next/navigation";

import { adminBreadcrumb } from "@/lib/admin/admin-breadcrumb";
import type { AdminNavItem } from "@/types/admin/nav";
import type { AdminMessages } from "@/types/forms/admin";

// The top bar's trail for the current page.
export const useAdminBreadcrumb = (
  items: readonly AdminNavItem[],
  t: AdminMessages,
) => adminBreadcrumb(usePathname(), items, t);
