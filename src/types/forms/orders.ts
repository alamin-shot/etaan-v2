import type { z } from "zod";

import type { createTrackFormSchema } from "@/validations/orders/track-form-schema";

export type TrackFormValues = z.infer<ReturnType<typeof createTrackFormSchema>>;
