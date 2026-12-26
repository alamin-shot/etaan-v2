"use client";

import { useRouter } from "next/navigation";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadNewPageSchema } from "@/lib/admin/form-loaders/own-content";
import { saveWithAddress } from "@/lib/admin/save-with-address";
import { isFreeSlug } from "@/lib/content/is-free-slug";
import type { NewPageProps } from "@/types/components/pages/admin-content-hub";

const service = () => import("@/services/admin/own-content");

// "Add page": its address comes from the title. Then the editor opens.
export function useNewPage({ t, ui }: NewPageProps) {
  const router = useRouter();
  return useDialogForm({
    loadSchema: loadNewPageSchema,
    messages: t.errors,
    values: { title: "" },
    problems: t.problems,
    ui,
    save: async ({ title }, key) => {
      const { createPage } = await service();
      const result = await saveWithAddress(
        title,
        // Another address is another request, so it needs a key of its own.
        (slug, attempt) =>
          createPage({ title, slug }, attempt ? crypto.randomUUID() : key),
        isFreeSlug,
      );
      if (result.ok) router.push(`/admin/content/pages/${result.data.slug}`);
      return result;
    },
  });
}
