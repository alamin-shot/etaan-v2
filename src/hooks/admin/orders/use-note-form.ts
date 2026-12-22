"use client";

import { useForm } from "react-hook-form";

import { useOrderSave } from "./use-order-save";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadNoteSchema } from "@/lib/admin/schema-loaders";
import type { AdminOrderText } from "@/types/components/pages/admin-order";
import type { NoteFormValues } from "@/types/forms/admin-order";
import type { NoteFormApi } from "@/types/hooks/admin-orders";

const service = () => import("@/services/admin/orders");

// "Add a note" (D-282 Q13). The field empties once the note is saved.
export function useNoteForm(orderId: string, t: AdminOrderText): NoteFormApi {
  const { pending, error, save } = useOrderSave(t);
  const resolver = useLazyZodResolver(loadNoteSchema, t.errors);
  const form = useForm<NoteFormValues>({
    resolver,
    defaultValues: { text: "" },
  });
  return {
    pending,
    error,
    form,
    onSubmit: (values) =>
      save(
        async () => (await service()).addOrderNote(orderId, values),
        () => form.reset(),
      ),
  };
}
