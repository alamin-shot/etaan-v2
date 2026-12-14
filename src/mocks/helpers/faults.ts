import { fail } from "@/mocks/helpers/respond";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockSettings } from "@/types/mocks/handler";

// Error codes a developer can force with the `x-mock-fault: <CODE>` header (API-CONTRACTS codes).
const FAULTS: Record<string, number> = {
  VALIDATION_FAILED: 422,
  UNAUTHENTICATED: 401,
  TOKEN_EXPIRED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  OUT_OF_STOCK: 409,
  PRICE_CHANGED: 409,
  RESERVATION_EXPIRED: 410,
  RATE_LIMITED: 429,
  INTERNAL: 500,
  UNAVAILABLE: 503,
};

// A forced fault (header, development only: the /api handler forwards it only there) or a
// random 503 at MOCK_FAULT_RATE. Null = answer normally.
export function mockFault(request: DataSourceRequest, settings: MockSettings) {
  const forced = request.headers?.["x-mock-fault"];
  const status = forced ? FAULTS[forced] : undefined;
  if (forced && status) return fail(status, forced, "Forced mock fault.");
  if (settings.faultRate > 0 && Math.random() < settings.faultRate) {
    return fail(503, "UNAVAILABLE", "Service unavailable.");
  }
  return null;
}
