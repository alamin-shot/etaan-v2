import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { staffRowSchema } from "@/validations/api/admin/staff-account-schemas";
import type {
  AcceptInvite,
  StaffInvite,
  StaffUpdate,
} from "@/types/api/admin/staff-accounts";

// Staff account services (BACKEND-ADMIN §4): /staff/* and the invitation.
export const inviteStaff = (body: StaffInvite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/staff", data: body, idempotencyKey },
    staffRowSchema,
  );

export const updateStaff = (id: string, body: StaffUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/staff/${id}`, data: body },
    staffRowSchema,
  );

export const sendInviteAgain = (id: string) =>
  adminRequest({ method: "POST", url: `/staff/${id}/invite` }, z.undefined());

// Only an invitation nobody has used (BACKEND-ADMIN §22).
export const deleteInvitation = (id: string) =>
  adminRequest({ method: "DELETE", url: `/staff/${id}` }, z.undefined());

export const resetTwoStep = (id: string) =>
  adminRequest(
    { method: "POST", url: `/staff/${id}/reset-two-step` },
    z.undefined(),
  );

export const acceptInvite = (body: AcceptInvite) =>
  adminRequest(
    { method: "POST", url: "/auth/accept-invite", data: body },
    z.undefined(),
  );
