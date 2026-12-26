import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { customerSchema } from "@/validations/api/admin/customer-schemas";
import { joinPreviewSchema } from "@/validations/api/admin/privacy-schemas";
import type { JoinWrite } from "@/types/admin/privacy";

// Personal data (BACKEND-ADMIN §33). The phone number goes in the body, never in an address.
export const eraseCustomer = (
  id: string,
  version: number,
  idempotencyKey: string,
) =>
  adminRequest(
    {
      method: "POST",
      url: `/customers/${id}/erase`,
      data: { version },
      idempotencyKey,
    },
    z.undefined(),
  );

export const previewJoin = (id: string, phone: string) =>
  adminRequest(
    { method: "POST", url: `/customers/${id}/join/preview`, data: { phone } },
    joinPreviewSchema,
  );

export const joinCustomers = (
  id: string,
  data: JoinWrite,
  idempotencyKey: string,
) =>
  adminRequest(
    { method: "POST", url: `/customers/${id}/join`, data, idempotencyKey },
    customerSchema,
  );
