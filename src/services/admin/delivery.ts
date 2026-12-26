import { adminRequest } from "@/lib/admin/http/admin-request";
import { courierSchema } from "@/validations/api/admin/courier-schemas";
import { unfinishedSchema } from "@/validations/api/admin/unfinished-schemas";
import type {
  CourierUpdate,
  CourierWrite,
  UnfinishedResult,
} from "@/types/api/admin/delivery";

// Delivery services (BACKEND-ADMIN §15).
export const createCourier = (data: CourierWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/couriers", data, idempotencyKey },
    courierSchema,
  );

export const updateCourier = (id: string, data: CourierUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/couriers/${id}`, data },
    courierSchema,
  );

export const saveUnfinishedResult = (id: string, data: UnfinishedResult) =>
  adminRequest(
    { method: "POST", url: `/unfinished-checkouts/${id}/result`, data },
    unfinishedSchema,
  );
