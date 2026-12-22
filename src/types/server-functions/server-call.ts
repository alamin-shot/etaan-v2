import type { NextRequest } from "next/server";
import type { z } from "zod";

import type { HttpMethod } from "@/types/data-source/request";
import type { serverCallSchema } from "@/validations/server-functions/server-call-schema";

// One call from the browser to our Next.js server (D-297): what to do, never where the backend is.
export type ServerCall = z.output<typeof serverCallSchema>;

// The answer: an HTTP-like status and the contract envelope (undefined for 204).
export type ServerAnswer = { status: number; body: unknown };

export type ServerFunction = (call: ServerCall) => Promise<ServerAnswer>;

export type RouteParams = Record<string, string>;

// One row of a route table: which handler answers a method + pattern (":id", "*path").
export type ServerRoute = {
  method: HttpMethod;
  pattern: string;
  handler: (
    request: NextRequest,
    params: RouteParams,
  ) => Promise<Response> | Response;
};

export type ServerCallGuard = (request: NextRequest) => boolean;
