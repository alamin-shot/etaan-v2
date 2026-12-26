import { z } from "zod";

export const listSettingsSchema = z.object({
  size: z.string(),
  columns: z.array(z.object({ id: z.string(), shown: z.boolean() })),
});
