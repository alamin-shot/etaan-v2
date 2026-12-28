import type { NextRequest } from "next/server";

import type { RouteParams } from "@/types/server-functions/server-call";

// An address proxy.ts answers itself: its handler is loaded only when it is asked for.
// null = there is nothing at this address (404).
export type ProxyAddress = {
  pattern: string;
  /** Default: GET (and HEAD). */
  method?: "POST";
  answer: (
    request: NextRequest,
    params: RouteParams,
  ) => Promise<Response | null>;
};
