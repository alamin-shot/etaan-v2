import { adminRequest } from "@/lib/admin/http/admin-request";
import { staffResponseSchema } from "@/validations/api/admin/staff-schemas";
import type { StaffPreferencesRequest } from "@/types/api/admin/auth";

// PATCH /admin/api/me/preferences: the theme is kept per staff member (D-156).
export const saveStaffPreferences = (body: StaffPreferencesRequest) =>
  adminRequest(
    {
      method: "PATCH",
      url: "/me/preferences",
      data: body,
      // Setting a theme twice is harmless, so a replay after a refresh is safe (§12.12).
      idempotencyKey: crypto.randomUUID(),
    },
    staffResponseSchema,
  );
