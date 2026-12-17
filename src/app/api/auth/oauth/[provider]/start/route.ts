import type { NextRequest } from "next/server";

import { oauthStart } from "@/lib/api-handlers/auth/oauth-start";

// Google/Facebook sign-in, step 1 (D-243): a plain link from the login page lands here.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/auth/oauth/[provider]/start">,
) {
  return oauthStart(request, (await params).provider);
}
