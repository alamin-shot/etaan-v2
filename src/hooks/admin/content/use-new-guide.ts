"use client";

import { useRouter } from "next/navigation";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadNewGuideSchema } from "@/lib/admin/form-loaders/own-content";
import type { NewGuideProps } from "@/types/components/pages/admin-content-hub";

const service = () => import("@/services/admin/own-content");

// "Add size guide": a copy of an existing one, opened to fill in the numbers.
export function useNewGuide({ t, ui }: NewGuideProps) {
  const router = useRouter();
  return useDialogForm({
    loadSchema: loadNewGuideSchema,
    messages: t.errors,
    values: { title: "", copyOf: "", sizeSet: "" },
    problems: t.problems,
    ui,
    save: async ({ sizeSet, ...values }, key) => {
      const body = { ...values, sizeSet: sizeSet || null };
      const result = await (await service()).createSizeGuide(body, key);
      if (result.ok)
        router.push(`/admin/content/size-guides/${result.data.id}`);
      return result;
    },
  });
}
