import type { z } from "zod";

import type {
  createCancelFormSchema,
  createNoteFormSchema,
  createShipFormSchema,
} from "@/validations/admin/order-form-schemas";

export type ShipFormValues = z.infer<ReturnType<typeof createShipFormSchema>>;
export type CancelFormValues = z.infer<
  ReturnType<typeof createCancelFormSchema>
>;
export type NoteFormValues = z.infer<ReturnType<typeof createNoteFormSchema>>;
