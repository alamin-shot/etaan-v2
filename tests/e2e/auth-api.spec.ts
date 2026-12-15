import { expect, test } from "@playwright/test";

// M5 batch 2: the BFF auth routes against the mock backend, cookies end to end.
const DEMO = { email: "demo@example.com", password: "etaan-demo-2026" };

test.describe("auth API (M5 batch 2)", () => {
  test("login → me → refresh → logout, tokens only in httpOnly cookies", async ({
    playwright,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://localhost").origin;
    const api = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { origin },
    });
    const login = await api.post("/api/auth/login", { data: DEMO });
    expect(login.status()).toBe(200);
    const body = await login.text();
    expect(JSON.parse(body).data.user.id).toBe("u_demo_email");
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
    expect(me.data.user.email).toBe(DEMO.email);

    expect((await api.post("/api/auth/refresh")).status()).toBe(204);
    const rotated = await api.storageState().then((s) => s.cookies);
    expect(rotated.find((c) => c.name === "rt")?.value).not.toBe(
      byName("rt")?.value,
    );

    expect(
      (
        await api.post("/api/auth/logout", { data: { reason: "user" } })
      ).status(),
    ).toBe(204);
    expect(await (await api.get("/api/auth/me")).json()).toEqual({
      data: { user: null, session: null },
    });
    expect((await api.post("/api/auth/refresh")).status()).toBe(401);
    await api.dispose();
  });

  test("generic 401 for a wrong password and an unknown email; 403 cross-origin", async ({
    request,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://localhost").origin;
    const send = (data: unknown, from = origin) =>
      request.post("/api/auth/login", { data, headers: { origin: from } });
    const wrong = await send({ ...DEMO, password: "wrong-password" });
    const unknown = await send({
      email: "nobody@example.com",
      password: "wrong-password",
    });
    expect(wrong.status()).toBe(401);
    expect(unknown.status()).toBe(401);
    const a = (await wrong.json()).error;
    const b = (await unknown.json()).error;
    expect([a.code, a.message]).toEqual([b.code, b.message]);
    expect((await send(DEMO, "https://evil.example")).status()).toBe(403);
  });
});
