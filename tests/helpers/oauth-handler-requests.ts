import { NextRequest } from "next/server";

// Requests and readers for the OAuth route handler tests (D-243).
export const oauthState = "s".repeat(43);
export const oauthTx = {
  provider: "google",
  state: oauthState,
  verifier: "v".repeat(43),
  returnTo: "/cart",
};

export const oauthGet = (path: string, cookie?: object) =>
  new NextRequest(`https://etaan.test/api/auth/oauth/${path}`, {
    headers: cookie
      ? { cookie: `oauth_tx=${encodeURIComponent(JSON.stringify(cookie))}` }
      : {},
  });

export const locationOf = (res: Response) => {
  const url = new URL(res.headers.get("location") ?? "");
  return url.pathname + url.search;
};

export const setCookieOf = (res: Response) =>
  res.headers.getSetCookie().join("\n");
