// The `token` of an email link (/reset-password?token=…, /verify-email?token=…), read when needed
// so these static pages need no search-params rendering.
export function readLinkToken(search: string): string | null {
  const token = new URLSearchParams(search).get("token");
  return token && token.length >= 16 && token.length <= 512 ? token : null;
}
