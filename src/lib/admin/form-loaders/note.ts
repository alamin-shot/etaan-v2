import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { loadTextFormSchema } from "@/lib/admin/form-loaders/text";

// The text of a note that is corrected; `message` when it is empty or too long.
export const loadNoteSchema = (message: string) =>
  loadTextFormSchema({ max: ORDER_TEXT_LIMITS.note, message });
