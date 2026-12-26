"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { toMenuForm, toMenuWrite } from "@/lib/admin/content/menu-form";
import { loadMenuFormSchema } from "@/lib/admin/form-loaders/shop-menu";
import { selectPushToast } from "@/store/ui/ui-selectors";
import type { MenuFormProps } from "@/types/components/pages/admin-shop-menu";

const service = () => import("@/services/admin/shop-menu");

// One part of the shop's menu, saved as a whole.
export function useMenuForm({ part, t, ui }: MenuFormProps) {
  const router = useRouter();
  const pushToast = useUiStore(selectPushToast);
  return useAdminEditor({
    initial: toMenuForm(part),
    version: part.version,
    loadSchema: loadMenuFormSchema,
    messages: t.errors,
    save: async (values, { version }) =>
      (await service()).saveMenu(part.id, toMenuWrite(values, version)),
    toForm: toMenuForm,
    problems: t.problems,
    // The page builds the form again, so the message stands outside it.
    onSaved: () => {
      pushToast(ui.editor.saved);
      router.refresh();
    },
    ui,
  });
}
