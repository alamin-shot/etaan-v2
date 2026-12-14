const SAFE_ID = /^[A-Za-z0-9-]{8,64}$/;

// Reuse the browser's x-request-id when it looks safe, so client and server logs line up.
export function requestIdOf(headers: Headers) {
  const incoming = headers.get("x-request-id");
  return incoming && SAFE_ID.test(incoming) ? incoming : crypto.randomUUID();
}
