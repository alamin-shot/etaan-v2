import { z } from "zod";

// POST /auth/logout (D-020): drafts are kept when the session expired.
export const logoutRequestSchema = z.object({
  reason: z.enum(["user", "expired"]),
});
