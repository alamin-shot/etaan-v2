"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadArrangeSchema } from "@/lib/admin/form-loaders/arrange";
import { toPicked } from "@/lib/admin/products/collection-form";
import type { ArrangeFormProps } from "@/types/components/pages/admin-arrange";
import type { Arrange } from "@/types/admin/arrange";

const service = () => import("@/services/admin/arrange");
const toForm = ({ products }: Arrange) => ({ products: toPicked(products) });

// Which products a category shows first.
export const useArrangeForm = ({ saved, t, ui }: ArrangeFormProps) =>
  useAdminEditor({
    initial: toForm(saved),
    version: saved.version,
    loadSchema: loadArrangeSchema,
    messages: t.errors,
    save: async ({ products }, { version }) =>
      (await service()).saveArrange({
        category: saved.category.id,
        version,
        productIds: products.map(({ productId }) => productId),
      }),
    toForm,
    problems: t.problems,
    ui,
  });
