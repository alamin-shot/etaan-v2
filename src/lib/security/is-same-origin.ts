// CSRF guard for state-changing handlers (Part 3, §12.13): the browser's Origin must be the host
// this request was sent to (a victim's browser cannot fake either header for another site).
// Without an Origin header, only `Sec-Fetch-Site: same-origin` is accepted.
export function isSameOrigin(headers: Headers) {
  const origin = headers.get("origin");
  const host = headers.get("host");
  if (origin) {
    try {
      return host !== null && new URL(origin).host === host;
    } catch {
      return false;
    }
  }
  return headers.get("sec-fetch-site") === "same-origin";
}
