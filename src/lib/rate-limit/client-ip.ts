// The visitor's IP as set by the hosting proxy (first x-forwarded-for entry, or x-real-ip).
// Locally there is none: "local". Used as a rate-limit key and passed to the backend; never
// stored or logged here.
export function clientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "local";
}
