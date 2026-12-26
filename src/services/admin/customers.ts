import { adminRequest } from "@/lib/admin/http/admin-request";
import { customerSchema } from "@/validations/api/admin/customer-schemas";
import type {
  CustomerBlock,
  CustomerNote,
  CustomerUpdate,
  CustomerWrite,
} from "@/types/api/admin/customers";

// Customer services (BACKEND-ADMIN §§5, 20): /customers/* only.
export const createCustomer = (data: CustomerWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/customers", data, idempotencyKey },
    customerSchema,
  );

export const updateCustomer = (id: string, data: CustomerUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/customers/${id}`, data },
    customerSchema,
  );

export const addCustomerNote = (id: string, body: CustomerNote) =>
  adminRequest(
    { method: "POST", url: `/customers/${id}/notes`, data: body },
    customerSchema,
  );

export const blockCustomer = (id: string, body: CustomerBlock) =>
  adminRequest(
    { method: "POST", url: `/customers/${id}/block`, data: body },
    customerSchema,
  );
