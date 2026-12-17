// The `error.code` of an API error body ("" when the body has none).
export function errorCodeOf(body: unknown) {
  if (typeof body !== "object" || body === null || !("error" in body))
    return "";
  const { error } = body;
  if (typeof error !== "object" || error === null || !("code" in error))
    return "";
  return String(error.code);
}
