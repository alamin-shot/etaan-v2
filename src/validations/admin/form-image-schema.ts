import { z } from "zod";

// One picture in a form: where it is and what it shows. `mediaId` is "" for one saved earlier.
export const formImageSchema = z.object({
  mediaId: z.string(),
  url: z.string(),
  width: z.number(),
  height: z.number(),
  alt: z.string().trim(),
});
