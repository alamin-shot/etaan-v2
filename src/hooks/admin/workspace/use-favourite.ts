"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { WORKSPACE_LIMITS } from "@/constants/admin/workspace";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadShortNameSchema } from "@/lib/admin/form-loaders/list-tools";
import { viewSearch } from "@/lib/admin/orders/view-search";
import type { Favourite } from "@/types/admin/workspace";
import type { FavouriteButtonProps } from "@/types/components/layout/admin-workspace";
import type { FavouriteState } from "@/types/hooks/admin-workspace";

const service = () => import("@/services/admin/workspace");
const heading = () =>
  document.querySelector("#main h1")?.textContent?.trim() ?? "";

// The page that shows now, with its filters, as a link at the top of the menu.
export function useFavourite({
  favourites,
  problems,
  ui,
}: FavouriteButtonProps): FavouriteState {
  const pathname = usePathname();
  const search = viewSearch(new URLSearchParams(useSearchParams()));
  const href = search ? `${pathname}?${search}` : pathname;
  const marked = favourites.some((one) => one.href === href);
  const store = async (next: Favourite[]) =>
    (await service()).saveWorkspace({ favourites: next });
  const removing = useAdminAction({ problems: {}, ui });
  const form = useDialogForm({
    loadSchema: loadShortNameSchema,
    messages: problems.errors,
    values: { name: "" },
    problems: problems.problems,
    ui,
    save: ({ name }) => store([...favourites, { label: name, href }]),
  });
  return {
    form,
    marked,
    off:
      removing.pending ||
      (!marked && favourites.length >= WORKSPACE_LIMITS.favourites),
    toggle: () => {
      if (marked)
        return removing.run(() =>
          store(favourites.filter((one) => one.href !== href)),
        );
      form.open();
      form.form.setValue("name", heading().slice(0, WORKSPACE_LIMITS.name));
    },
  };
}
