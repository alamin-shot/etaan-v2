import { LIST_EXPORTS } from "@/constants/admin/list-tools";
import type { ExportList, ListName } from "@/types/admin/list-tools";

export const isExportList = (list: string): list is ExportList =>
  list in LIST_EXPORTS;

// The CSV file of what the filters show; null for lists without one, or without the permission.
export const exportHref = (
  list: ListName,
  search: string,
  permissions: readonly string[],
) =>
  isExportList(list) && permissions.includes(LIST_EXPORTS[list])
    ? (`/admin/export/${list}${search}` as const)
    : null;
