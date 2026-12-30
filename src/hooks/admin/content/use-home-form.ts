"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { toHome, toHomeForm } from "@/lib/admin/content/home-form";
import { loadHomeFormSchema } from "@/lib/admin/form-loaders/content";
import type { HomeFormProps } from "@/types/components/pages/admin-content";

const service = () => import("@/services/admin/content");

// The home page: the whole list is saved at once, in order.
export const useHomeForm = ({ home, videos, t, ui }: HomeFormProps) =>
  useAdminEditor({
    initial: toHomeForm(home),
    version: home.version,
    loadSchema: loadHomeFormSchema,
    messages: t.errors,
    save: async (values, { version }) =>
      (await service()).saveHome(toHome(values, version, videos)),
    toForm: toHomeForm,
    problems: {},
    ui,
  });
