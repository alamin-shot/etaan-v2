import { z } from "zod";

import { STAFF_ROLES } from "@/constants/admin/roles";
import { THEME_CHOICES } from "@/constants/theme/themes";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// The signed-in staff member as the browser may see it: no password hash, no 2FA secret.
// `permissions` are `module.action` codes from the backend (D-149); the UI only hides with them.
export const staffSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(120),
  email: z.email(),
  role: z.enum(STAFF_ROLES),
  permissions: z.array(z.string().regex(/^[a-z]+\.[a-z]+$/)).max(200),
  theme: z.enum(THEME_CHOICES).nullable(),
});

// GET /admin/auth/me → the staff member and when the access token ends.
export const staffMeResponseSchema = z.object({
  staff: staffSchema,
  session: z.object({ expiresAt: isoDateTimeSchema }),
});

// PATCH /admin/me/preferences: the theme is saved per staff member (D-156, "system" D-273).
export const staffPreferencesRequestSchema = z.object({
  theme: z.enum(THEME_CHOICES),
});

export const staffResponseSchema = z.object({ staff: staffSchema });
