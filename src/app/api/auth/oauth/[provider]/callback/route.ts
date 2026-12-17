import type { NextRequest } from "next/server";

import { oauthCallback } from "@/lib/api-handlers/auth/oauth-callback";

// Google/Facebook sign-in, step 2 (D-243): the provider sends the visitor back here.
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/auth/oauth/[provider]/callback">,
) {
  return oauthCallback(request, (await params).provider);
}
