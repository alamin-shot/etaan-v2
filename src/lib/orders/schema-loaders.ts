import type { OrderMessages } from "@/types/components/features/orders";

// Module-level loader for the tracking form: imported on the first check (§3.1).
export const loadTrackSchema = async (t: OrderMessages) =>
  (
    await import("@/validations/orders/track-form-schema")
  ).createTrackFormSchema(t);
