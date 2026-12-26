"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadMenuChoiceSchema } from "@/lib/admin/form-loaders/list-tools";
import type { ArrangeMenuProps } from "@/types/components/layout/admin-workspace";
import type { MenuChoiceState } from "@/types/hooks/admin-workspace";

const service = () => import("@/services/admin/workspace");

// Which menu entries and favourites stay, saved with the account.
export const useArrangeMenu = ({
  items,
  workspace,
  ui,
}: ArrangeMenuProps): MenuChoiceState =>
  useDialogForm({
    loadSchema: loadMenuChoiceSchema,
    messages: null,
    values: {
      items: items.map(({ id }) => ({
        id: String(id),
        shown: !workspace.hidden.includes(id),
      })),
      favourites: workspace.favourites.map(({ href }) => ({
        href,
        shown: true,
      })),
    },
    problems: {},
    ui,
    save: async (chosen) =>
      (await service()).saveWorkspace({
        hidden: chosen.items.filter(({ shown }) => !shown).map(({ id }) => id),
        favourites: workspace.favourites.filter(({ href }) =>
          chosen.favourites.some((one) => one.shown && one.href === href),
        ),
      }),
  });
