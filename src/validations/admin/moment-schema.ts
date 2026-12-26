import { z } from "zod";

export const momentSchema = z.object({ day: z.string(), time: z.string() });
