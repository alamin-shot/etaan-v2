import { z } from "zod";

// Cookie settings: the only choice is statistics.
export const consentFormSchema = z.object({ statistics: z.boolean() });
