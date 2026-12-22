"use server";

import { isAdminIpAllowed } from "@/lib/proxy/admin-ip-allowed";
import { runServerCall } from "@/lib/server-functions/run-server-call";
import { STAFF_ROUTES } from "@/lib/server-functions/routes/staff-routes";
import type {
  ServerAnswer,
  ServerCall,
} from "@/types/server-functions/server-call";

// The staff console's only door to our server (D-297). A Server Function can be posted to any page,
// so the staff IP allowlist (D-171) is checked here too, not only in proxy.ts.
export async function callStaff(call: ServerCall): Promise<ServerAnswer> {
  return runServerCall(call, STAFF_ROUTES, (request) =>
    isAdminIpAllowed(request, process.env.ADMIN_IP_ALLOWLIST),
  );
}
