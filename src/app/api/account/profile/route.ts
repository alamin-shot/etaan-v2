import type { NextRequest } from "next/server";

import { profileUpdate } from "@/lib/api-handlers/account/profile-update";

// Dedicated handler: the name form on /account (D-247).
export async function PATCH(request: NextRequest) {
  return profileUpdate(request);
}
