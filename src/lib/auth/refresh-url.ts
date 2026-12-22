// GET /session/renew?returnTo=… (D-234): renews the session before a protected page renders,
// then sends the visitor back. The handler checks returnTo again with safeReturnTo.
export function refreshUrl(returnTo: string) {
  const params = new URLSearchParams({ returnTo });
  const url: `/session/renew?${string}` = `/session/renew?${params.toString()}`;
  return url;
}
