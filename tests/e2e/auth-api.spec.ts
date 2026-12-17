import { expect, test } from "@playwright/test";

import { freshEmail } from "../helpers/demo-mailbox-e2e";
import { signInByEmail } from "../helpers/otp-api-e2e";

// The BFF auth routes against the mock backend, cookies end to end (M5 batch 2, D-240).
test.describe("auth API", () => {
  test("code sign-in → me → refresh → logout, tokens only in httpOnly cookies", async ({
    playwright,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://localhost").origin;
    const api = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { origin },
    });
    const email = freshEmail();
    const login = await signInByEmail(api, email);
    expect(login.status()).toBe(200);
    const body = await login.text();
    expect(JSON.parse(body).data).toMatchObject({
      isNew: true,
      user: { email },
    });
    const cookies = await api.storageState().then((s) => s.cookies);
    const byName = (name: string) => cookies.find((c) => c.name === name);
    expect(byName("at")).toMatchObject({ httpOnly: true, path: "/" });
    expect(byName("rt")).toMatchObject({
      httpOnly: true,
      path: "/api/auth",
      sameSite: "Strict",
    });
    expect(byName("sx")).toMatchObject({ httpOnly: false });
    expect(body).not.toContain(byName("at")?.value ?? "-");
    expect(body).not.toContain(byName("rt")?.value ?? "-");

    const me = await (await api.get("/api/auth/me")).json();
    expect(me.data.user.email).toBe(email);

    expect((await api.post("/api/auth/refresh")).status()).toBe(204);
    const rotated = await api.storageState().then((s) => s.cookies);
    expect(rotated.find((c) => c.name === "rt")?.value).not.toBe(
      byName("rt")?.value,
    );

    const out = await api.post("/api/auth/logout", {
      data: { reason: "user" },
    });
    expect(out.status()).toBe(204);
    expect(await (await api.get("/api/auth/me")).json()).toEqual({
      data: { user: null, session: null },
    });
    expect((await api.post("/api/auth/refresh")).status()).toBe(401);
    await api.dispose();
  });

  test("password routes are gone; cross-origin code requests get 403", async ({
    request,
  }) => {
    for (const path of ["login", "register", "password/forgot"]) {
      const res = await request.post(`/api/auth/${path}`, { data: {} });
      // Not served: the catch-all proxy answers 405 for a POST it does not forward.
      expect([404, 405]).toContain(res.status());
    }
    const res = await request.post("/api/auth/otp/send", {
      data: { channel: "email", email: freshEmail(), purpose: "login" },
      headers: { origin: "https://evil.example" },
    });
    expect(res.status()).toBe(403);
  });
});
