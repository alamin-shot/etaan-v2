import { adminRequest } from "@/lib/admin/http/admin-request";
import { returnSchema } from "@/validations/api/admin/return-schemas";
import type {
  RefundAsk,
  RefundDecision,
  ReturnCreate,
  ReturnReceive,
} from "@/types/api/admin/returns";

const post = (path: string, data: unknown, idempotencyKey?: string) =>
  adminRequest(
    { method: "POST", url: `/returns${path}`, data, idempotencyKey },
    returnSchema,
  );

// Return services (BACKEND-ADMIN §6): /returns/* only. `key`: against doing it twice (§18.8).
export const createReturn = (body: ReturnCreate, key: string) =>
  post("", body, key);

export const receiveReturn = (id: string, body: ReturnReceive) =>
  post(`/${id}/receive`, body);

export const cancelReturn = (id: string, reason: string, version: number) =>
  post(`/${id}/cancel`, { reason, version });

export const askRefund = (id: string, body: RefundAsk, key: string) =>
  post(`/${id}/refund`, body, key);

export const decideRefund = (id: string, body: RefundDecision) =>
  post(`/${id}/refund/decision`, body);

export const recordRefund = (
  id: string,
  reference: string,
  version: number,
  key: string,
) => post(`/${id}/refund/paid`, { reference, version }, key);

export const createExchange = (id: string, version: number, key: string) =>
  post(`/${id}/exchange`, { version }, key);
