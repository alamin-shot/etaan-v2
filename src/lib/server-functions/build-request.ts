import "server-only";

import { NextRequest } from "next/server";

import type { ServerCall } from "@/types/server-functions/server-call";

// Headers that describe the browser's own POST to the page, not the call inside it.
const NOT_OURS = [
  "accept",
  "connection",
  "content-length",
  "content-type",
  "idempotency-key",
  "next-action",
  "next-router-state-tree",
  "transfer-encoding",
  "x-request-id",
];

// The call as a normal request, so every handler keeps its checks: real cookies, Origin, Host and
// IP headers come from the browser's request; only the id and Idempotency-Key come from the call.
export function buildRequest(call: ServerCall, incoming: Headers) {
  const headers = new Headers(incoming);
  for (const name of NOT_OURS) headers.delete(name);
  headers.set("accept", "application/json");
  if (call.requestId) headers.set("x-request-id", call.requestId);
  if (call.idempotencyKey) headers.set("idempotency-key", call.idempotencyKey);
  if (call.body instanceof Blob) {
    headers.set("content-type", call.body.type);
    headers.set("content-length", String(call.body.size));
  } else if (call.body !== undefined) {
    headers.set("content-type", "application/json");
  }
  const scheme = incoming.get("x-forwarded-proto")?.split(",")[0] ?? "http";
  const host = incoming.get("host") ?? "localhost";
  return new NextRequest(new URL(call.url, `${scheme}://${host}`), {
    method: call.method,
    headers,
    body: call.method === "GET" ? undefined : call.body,
  });
}
