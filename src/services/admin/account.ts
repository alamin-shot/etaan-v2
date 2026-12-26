import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { staffResponseSchema } from "@/validations/api/admin/staff-schemas";
import type { AccountName, AccountPassword } from "@/types/api/admin/account";

// The signed-in staff member's own account (BACKEND-ADMIN §18): /me/* only.
export const saveMyName = (data: AccountName) =>
  adminRequest({ method: "PATCH", url: "/me", data }, staffResponseSchema);

export const changeMyPassword = (data: AccountPassword) =>
  adminRequest({ method: "POST", url: "/me/password", data }, z.undefined());

export const signOutOthers = () =>
  adminRequest(
    { method: "POST", url: "/me/sessions/sign-out-others" },
    z.undefined(),
  );
