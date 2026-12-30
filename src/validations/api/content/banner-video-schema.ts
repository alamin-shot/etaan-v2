import { z } from "zod";

// One version of a banner's video: the same film in several formats, the best first (BACKEND-VIDEO).
export const videoCutSchema = z.object({
  sources: z
    .array(
      z.object({
        src: z.string().regex(/^\/(?!\/)\S+$/),
        type: z.string().regex(/^video\/mp4(;|$)/),
      }),
    )
    .min(1)
    .max(4),
});

// The wide version for computers and the upright one for phones.
export const bannerVideoSchema = z.object({
  desktop: videoCutSchema,
  mobile: videoCutSchema,
});
