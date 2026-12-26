"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadCollectionFormSchema } from "@/lib/admin/form-loaders/collections";
import {
  toCollectionForm,
  toCollectionWrite,
} from "@/lib/admin/products/collection-form";
import { collectionHref } from "@/lib/admin/products/product-tools-href";
import type { CollectionFormProps } from "@/types/components/pages/admin-product-tools";

const service = () => import("@/services/admin/product-tools");

// Creates a collection (Idempotency-Key) and opens it, or saves the changes of one.
export function useCollectionForm(props: CollectionFormProps) {
  const { saved, initial, t, ui } = props;
  const router = useRouter();
  return useAdminEditor({
    initial,
    version: saved?.version ?? 1,
    loadSchema: loadCollectionFormSchema,
    messages: t.errors,
    save: async (values, { version, key }) => {
      const api = await service();
      const body = toCollectionWrite(values);
      return saved
        ? api.updateCollection(saved.id, { ...body, version })
        : api.createCollection(body, key);
    },
    toForm: toCollectionForm,
    problems: t.problems,
    fields: { NAME_TAKEN: "name" },
    onSaved: saved ? undefined : ({ id }) => router.replace(collectionHref(id)),
    ui,
  });
}
