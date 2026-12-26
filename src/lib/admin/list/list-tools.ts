import "server-only";

import { cookies } from "next/headers";

import { ADMIN_LISTS_COOKIE } from "@/constants/admin/cookie-names";
import { LIST_PARAM } from "@/constants/admin/list";
import { LIST_SORTS } from "@/constants/admin/list-tools";
import { allowedActions, isItemKind } from "@/lib/admin/items/item-permission";
import { exportHref } from "@/lib/admin/list/export-href";
import { DEFAULT_PREFS, parseListPrefs } from "@/lib/admin/list/list-prefs";
import { listSearch } from "@/lib/admin/list/list-search";
import { parseSort } from "@/lib/admin/list/parse-sort";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requireStaff } from "@/lib/admin/require-staff";
import { readWorkspace } from "@/lib/admin/workspace/read-workspace";
import { without } from "@/lib/without";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ListName, ListTools } from "@/types/admin/list-tools";
import type { RawSearchParams } from "@/types/params/listing";

const text = (value: string | string[] | undefined) =>
  typeof value === "string" ? value : undefined;

// Sorting, columns, rows per page, ticks, row menu and CSV of a list (plan 26 A), for this address,
// this browser and this person. null: switched off, the list stays as it was.
export async function listTools(
  list: ListName,
  params: RawSearchParams = {},
): Promise<ListTools | null> {
  if (!isModuleOn("listTools")) return null;
  const [staff, jar, t, workspace] = await Promise.all([
    requireStaff("/admin"),
    cookies(),
    getDictionary("adminTools"),
    readWorkspace(),
  ]);
  const prefs =
    parseListPrefs(jar.get(ADMIN_LISTS_COOKIE)?.value)[list] ?? DEFAULT_PREFS;
  const sortable: readonly string[] = LIST_SORTS[list];
  const asked = parseSort(text(params[LIST_PARAM.sort]) ?? null);
  const sort = asked && sortable.includes(asked.id) ? asked : undefined;
  const filters = without(params, LIST_PARAM.page, LIST_PARAM.panel);
  const search = listSearch(
    Object.fromEntries(
      Object.entries(filters).map(([name, value]) => [name, text(value)]),
    ),
  );
  return {
    list,
    prefs,
    sort,
    sortable,
    query: {
      ...(sort && { sort: text(params[LIST_PARAM.sort]) }),
      pageSize: prefs.size,
    },
    search,
    items: isItemKind(list)
      ? { kind: list, actions: allowedActions(list, staff.permissions) }
      : null,
    exportHref: exportHref(list, search, staff.permissions),
    views: workspace && (workspace.views[list] ?? []),
    t,
  };
}
