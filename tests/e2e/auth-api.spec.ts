import { expect, test } from "@playwright/test";

import { freshEmail } from "../helpers/demo-mailbox-e2e";
import { signInByEmail } from "../helpers/otp-api-e2e";
import { callRequest } from "../helpers/server-call";
import { shopCall } from "../helpers/server-calls-e2e";

// Sign-in against the mock backend, cookies end to end (M5 batch 2, D-240, D-297).
test.describe("sign-in calls", () => {
  test("code sign-in → me → refresh → logout, tokens only in httpOnly cookies", async ({
    playwright,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://localhost").origin;
    const api = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { origin },
    });
    const call = (method: string, url: string, body?: unknown) =>
      shopCall(api, origin, method, url, body);
    const email = freshEmail();
    const login = await signInByEmail(api, origin, email);
    expect(login.status).toBe(200);
    expect(login.body.data).toMatchObject({ isNew: true, user: { email } });
    const cookies = await api.storageState().then((s) => s.cookies);
    const byName = (name: string) => cookies.find((c) => c.name === name);
    expect(byName("at")).toMatchObject({ httpOnly: true, path: "/" });
    expect(byName("rt")).toMatchObject({
      httpOnly: true,
      path: "/",
      sameSite: "Strict",
    });
    expect(byName("sx")).toMatchObject({ httpOnly: false });
    const body = JSON.stringify(login.body);
    expect(body).not.toContain(byName("at")?.value ?? "-");
    expect(body).not.toContain(byName("rt")?.value ?? "-");

    expect((await call("GET", "/auth/me")).body.data.user.email).toBe(email);

    expect((await call("POST", "/auth/refresh")).status).toBe(204);
    const rotated = await api.storageState().then((s) => s.cookies);
    expect(rotated.find((c) => c.name === "rt")?.value).not.toBe(
      byName("rt")?.value,
    );

    const out = await call("POST", "/auth/logout", { reason: "user" });
    expect(out.status).toBe(204);
    expect((await call("GET", "/auth/me")).body).toEqual({
      data: { user: null, session: null },
    });
    expect((await call("POST", "/auth/refresh")).status).toBe(401);
    await api.dispose();
  });

  test("password calls are gone; cross-origin calls are refused", async ({
    request,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://localhost").origin;
    for (const path of ["login", "register", "password/forgot"]) {
      const answer = await shopCall(
        request,
        origin,
        "POST",
        `/auth/${path}`,
        {},
      );
      expect(answer.status, path).toBe(404);
    }
    const { headers, data } = callRequest(
      "callShop",
      "POST",
      "/auth/otp/send",
      {
        channel: "email",
        email: freshEmail(),
        purpose: "login",
      },
    );
    const refused = await request.post("/", {
      headers: { ...headers, origin: "https://evil.example" },
      data,
    });
    expect(refused.status()).toBe(500);
  });
});
