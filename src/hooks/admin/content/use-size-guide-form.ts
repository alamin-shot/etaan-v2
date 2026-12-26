"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadSizeGuideFormSchema } from "@/lib/admin/form-loaders/content";
import { toGuideForm, withGuideValues } from "@/lib/admin/content/guide-form";
import type { SizeGuideFormProps } from "@/types/components/pages/admin-content";

const service = () => import("@/services/admin/content");

export const useSizeGuideForm = ({
  saved,
  categories,
  t,
  ui,
}: SizeGuideFormProps) =>
  useAdminEditor({
    initial: toGuideForm(saved, categories),
    version: saved.version,
    loadSchema: loadSizeGuideFormSchema,
    messages: t.errors,
    save: async (values, { version }) =>
      (await service()).saveSizeGuide({
        ...withGuideValues(saved, values),
        version,
      }),
    toForm: (guide) => toGuideForm(guide, categories),
    problems: {},
    ui,
  });
