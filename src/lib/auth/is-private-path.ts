// Pages only a signed-in customer may see (plan 14 §4): /account and everything under it.
// Used by proxy.ts and by the client when another tab logs out (D-248).
export const isPrivatePath = (pathname: string) =>
  /^\/account(\/|$)/.test(pathname);
