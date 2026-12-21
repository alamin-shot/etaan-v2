import { z } from "zod";

import { THEME_CHOICES } from "@/constants/theme/themes";

// Shapes of the admin records in the mock store, checked on every read.
export const themePreferenceSchema = z.object({
  theme: z.enum(THEME_CHOICES),
});

export const staffChallengeSchema = z.object({
  staffId: z.string(),
  tries: z.int().nonnegative(),
});

export const staffSessionSchema = z.object({
  staffId: z.string(),
  startedAt: z.number(),
});

export const failureSchema = z.object({ count: z.int().nonnegative() });
