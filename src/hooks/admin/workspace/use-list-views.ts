"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { WORKSPACE_LIMITS } from "@/constants/admin/workspace";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadShortNameSchema } from "@/lib/admin/form-loaders/list-tools";
import { viewSearch } from "@/lib/admin/orders/view-search";
import type { ListView } from "@/types/admin/workspace";
import type { ListViewsProps } from "@/types/components/shared/admin-workspace";
import type { ListViewsState } from "@/types/hooks/admin-workspace";

const service = () => import("@/services/admin/workspace");

// Named filters of one list, saved with the staff account: there on every device.
export function useListViews({
  list,
  views,
  t,
  ui,
}: ListViewsProps): ListViewsState {
  const page = usePathname().replace(/^\/admin\/?/, "");
  const search = viewSearch(new URLSearchParams(useSearchParams()));
  const saved = views ?? [];
  const store = async (next: ListView[]) =>
    (await service()).saveWorkspace({ views: { [list]: next } });
  const removing = useAdminAction({ problems: {}, ui });
  const form = useDialogForm({
    loadSchema: loadShortNameSchema,
    messages: t.errors,
    values: { name: "" },
    problems: t.problems,
    ui,
    save: ({ name }) => store([...saved, { name, search }]),
  });
  return {
    form,
    error: removing.error,
    canSave:
      search !== "" &&
      saved.length < WORKSPACE_LIMITS.views &&
      !saved.some((view) => view.search === search),
    views: saved.map((view) => ({
      name: view.name,
      href: `/admin/${page}?${view.search}`,
      current: view.search === search,
    })),
    remove: (name) =>
      removing.run(() => store(saved.filter((view) => view.name !== name))),
  };
}
