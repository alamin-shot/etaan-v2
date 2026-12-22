import "server-only";

import { headers } from "next/headers";

import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { applyCookies } from "@/lib/server-functions/apply-cookies";
import { buildRequest } from "@/lib/server-functions/build-request";
import { findRoute } from "@/lib/server-functions/find-route";
import { serverCallSchema } from "@/validations/server-functions/server-call-schema";
import type {
  ServerAnswer,
  ServerCallGuard,
  ServerRoute,
} from "@/types/server-functions/server-call";

async function toAnswer(response: Response): Promise<ServerAnswer> {
  const text = await response.text();
  return {
    status: response.status,
    body: text ? JSON.parse(text) : undefined,
  };
}

// One browser call (D-297): check its shape → find the handler in the table → run it with the
// browser's real headers and cookies → set its cookies → its status and body. The handlers call
// the backend with the secret key; neither the key nor a token is ever in the answer.
export async function runServerCall(
  input: unknown,
  routes: readonly ServerRoute[],
  allowed: ServerCallGuard = () => true,
): Promise<ServerAnswer> {
  const incoming = await headers();
  const refuse = (status: number, code: string, message: string) =>
    toAnswer(jsonErrorOf(status, code, message, requestIdOf(incoming)));
  const call = serverCallSchema.safeParse(input);
  if (!call.success) {
    return refuse(422, "VALIDATION_FAILED", "Invalid request.");
  }
  const request = buildRequest(call.data, incoming);
  const { pathname } = request.nextUrl;
  const found = allowed(request)
    ? findRoute(routes, request.method, pathname)
    : null;
  if (!found) return refuse(404, "NOT_FOUND", "Not found.");
  const response = await found.route.handler(request, found.params);
  await applyCookies(response);
  return toAnswer(response);
}
