import type { APIRequestContext, Page, Request, Route } from "@playwright/test";

import { callRequest, readAnswer } from "./server-call";

// The browser's calls are posted to the page it is on (D-297), so a test finds one by the address
// inside it ("/cart/items"), or by its path for the few forms with an address of their own.
export const asksFor = (request: Request, url: string | RegExp) => {
  if (request.method() !== "POST") return false;
  if (new URL(request.url()).pathname === url) return true;
  const inside = /"url":"([^"]+)"/.exec(request.postData() ?? "")?.[1] ?? "";
  return typeof url === "string" ? inside.startsWith(url) : url.test(inside);
};

// page.route for such a call. Returns a function that removes the handler again.
export async function onServerCall(
  page: Page,
  url: string | RegExp,
  handler: (route: Route) => unknown,
) {
  const listener = async (route: Route) => {
    if (asksFor(route.request(), url)) await handler(route);
    else await route.fallback();
  };
  await page.route("**/*", listener);
  return () => page.unroute("**/*", listener);
}

// The real answer of the shop's clock, with another time in it.
export const withTime = (now: string) => async (route: Route) => {
  const response = await route.fetch();
  const body = (await response.text()).replace(
    /"now":"[^"]+"/,
    `"now":"${now}"`,
  );
  await route.fulfill({ response, body });
};

// One call to the shop's function without a page, with this context's cookies.
export async function shopCall(
  api: APIRequestContext,
  origin: string,
  method: string,
  url: string,
  body?: unknown,
) {
  const { headers, data } = callRequest("callShop", method, url, body);
  const response = await api.post(`${origin}/`, {
    headers: { ...headers, origin },
    data,
  });
  return readAnswer(new Uint8Array(await response.body()));
}

// One staff call from inside an admin page, so the staff cookies (Path=/admin) go with it.
export async function staffCall(
  page: Page,
  method: string,
  url: string,
  body?: unknown,
) {
  const { headers, data } = callRequest("callStaff", method, url, body);
  const text = await page.evaluate(
    async (init) => (await fetch(location.pathname, init)).text(),
    { method: "POST", headers, body: data },
  );
  return readAnswer(text);
}
