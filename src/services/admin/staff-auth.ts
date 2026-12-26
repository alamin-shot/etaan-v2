import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { staffLoginNextSchema } from "@/validations/api/admin/enroll-schema";
import { staffResponseSchema } from "@/validations/api/admin/staff-schemas";
import type {
  StaffLoginRequest,
  StaffLogoutRequest,
  StaffVerifyRequest,
} from "@/types/api/admin/auth";

// Staff sign-in services (plan 16 §3), through our server only.
export const staffLogin = (body: StaffLoginRequest) =>
  adminRequest(
    { method: "POST", url: "/auth/login", data: body },
    staffLoginNextSchema,
  );

export const staffVerify = (body: StaffVerifyRequest) =>
  adminRequest(
    { method: "POST", url: "/auth/verify-2fa", data: body },
    staffResponseSchema,
  );

export const staffLogout = (body: StaffLogoutRequest) =>
  adminRequest(
    { method: "POST", url: "/auth/logout", data: body },
    z.undefined(),
  );
