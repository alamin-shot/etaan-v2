import { adminRequest } from "@/lib/admin/http/admin-request";
import {
  changePreviewSchema,
  changeResultSchema,
} from "@/validations/api/admin/product-change-schemas";
import { quickEditResultSchema } from "@/validations/api/admin/quick-edit-schemas";
import type {
  ChangePreviewRequest,
  ChangeRequest,
  QuickEdit,
} from "@/types/admin/product-changes";

// Many products at once, and one from the list (BACKEND-ADMIN §28).
export const previewChange = (data: ChangePreviewRequest) =>
  adminRequest(
    { method: "POST", url: "/products/changes/preview", data },
    changePreviewSchema,
  );

export const changeProducts = (data: ChangeRequest, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/products/changes", data, idempotencyKey },
    changeResultSchema,
  );

export const changeBack = (id: string, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: `/products/changes/${id}/back`, idempotencyKey },
    changeResultSchema,
  );

export const quickEdit = (id: string, data: QuickEdit) =>
  adminRequest(
    { method: "PATCH", url: `/products/${id}/quick`, data },
    quickEditResultSchema,
  );
