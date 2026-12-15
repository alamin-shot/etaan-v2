import type { z } from "zod";

import type {
  backendLoginResponseSchema,
  backendLogoutRequestSchema,
  backendTokensSchema,
} from "@/validations/api/auth/token-schemas";

// Backend ↔ BFF auth bodies (API-CONTRACTS "Backend ↔ BFF auth"); never sent to the browser.
export type BackendTokens = z.infer<typeof backendTokensSchema>;
export type BackendLoginResponse = z.infer<typeof backendLoginResponseSchema>;
export type BackendLogoutRequest = z.infer<typeof backendLogoutRequestSchema>;
