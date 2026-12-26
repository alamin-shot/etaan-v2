"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { useOrderViewsStore } from "@/hooks/store/use-order-views-store";
import { loadShortNameSchema } from "@/lib/admin/form-loaders/list-tools";
import { viewSearch } from "@/lib/admin/orders/view-search";
import {
  selectOrderViews,
  selectRemoveOrderView,
  selectSaveOrderView,
} from "@/store/admin/order-views/order-views-selectors";
import { orderViewsStore } from "@/store/admin/order-views/order-views-store";
import type { ShortNameValues } from "@/types/forms/admin-list-tools";
import type { OrderDeskErrors } from "@/types/forms/admin-order-desk";
import type { SavedViewsState } from "@/types/hooks/admin-order-desk";

// Filters staff use every day, under a name, in this browser.
export function useSavedViews(errors: OrderDeskErrors): SavedViewsState {
  const search = viewSearch(new URLSearchParams(useSearchParams()));
  const views = useOrderViewsStore(selectOrderViews);
  const save = useOrderViewsStore(selectSaveOrderView);
  const remove = useOrderViewsStore(selectRemoveOrderView);
  const dialog = useDisclosure();
  const form = useForm<ShortNameValues>({
    resolver: useLazyZodResolver(loadShortNameSchema, errors),
    defaultValues: { name: "" },
  });
  useEffect(() => void orderViewsStore.persist.rehydrate(), []);
  return {
    views: views.map((view) => ({
      name: view.name,
      href: `/admin/orders?${view.search}` as const,
      current: view.search === search,
    })),
    remove,
    canSave: search !== "" && !views.some((view) => view.search === search),
    form,
    dialog,
    onSubmit: ({ name }) => {
      save({ name, search });
      form.reset();
      dialog.onClose();
    },
  };
}
