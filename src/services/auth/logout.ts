import { z } from "zod";

import { clientRequest } from "@/lib/http/client-request";
import type { LogoutRequest } from "@/types/api/auth";

// Browser: POST /api/auth/logout (clears the auth cookies). Never bucketed, never retried.
export function logout(body: LogoutRequest) {
  return clientRequest(
    { method: "POST", url: "/auth/logout", data: body },
    z.undefined(),
  );
}
