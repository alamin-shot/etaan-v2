import type { NextRequest } from "next/server";

import {
  DEMO_MAILBOX_COOKIE,
  DEMO_MAILBOX_HEADER,
  DEMO_MAILBOX_ID,
} from "@/constants/demo/demo-mailbox";
import { forwardHeaders } from "@/lib/api-proxy/forward-headers";

// Headers for auth calls that may "send" an email or SMS: the usual ones plus the demo mailbox id,
// present only when proxy.ts set the demo cookie (mocks outside production, D-229).
export function authForwardHeaders(request: NextRequest, requestId: string) {
  const headers = forwardHeaders(request, requestId);
  const mailbox = request.cookies.get(DEMO_MAILBOX_COOKIE)?.value;
  if (mailbox && DEMO_MAILBOX_ID.test(mailbox)) {
    headers[DEMO_MAILBOX_HEADER] = mailbox;
  }
  return headers;
}
