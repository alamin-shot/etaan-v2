import { z } from "zod";

// What may come back from sessionStorage for the code-sent store (anything else is dropped).
export const codeSentSchema = z.object({
  waits: z.record(z.string(), z.number().int().positive()),
});
