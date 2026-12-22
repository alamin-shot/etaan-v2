import { expect, test } from "@playwright/test";

import { features } from "../../src/config/features";

test("switched off: no form in the footer, and its API is closed", async ({
  request,
}) => {
  test.skip(features.newsletter, "The newsletter is on.");
  expect(await (await request.get("/")).text()).not.toContain(
    "Be the first to know",
  );
  const sent = await request.post("/api/newsletter/subscribe", { data: {} });
  expect(sent.status()).toBe(404);
});

test.describe("newsletter sign-up (D-145, D-213)", () => {
  test.skip(!features.newsletter, "Off until the backend sends it (Q17).");

  test("handler: origin check, server-side validation, 204 on success", async ({
    request,
    baseURL,
  }) => {
    const ownOrigin = new URL(baseURL ?? "http://localhost").origin;
    const send = (data: unknown, origin = ownOrigin) =>
      request.post("/api/newsletter/subscribe", { data, headers: { origin } });
    expect(
      (await send({ email: "a@example.com" }, "https://evil.example")).status(),
    ).toBe(403);
    const invalid = await send({ email: "nope" });
    expect(invalid.status()).toBe(422);
    expect((await invalid.json()).error.fieldErrors).toEqual({
      email: ["INVALID"],
    });
    expect((await send({ email: "a@example.com" })).status()).toBe(204);
  });

  test("form: success message, read out by screen readers", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const form = page.getByRole("form", { name: "Be the first to know" });
    await form.getByLabel("Email address").fill("reader@example.com");
    await form.getByRole("button", { name: "Sign up" }).click();
    await expect(form.locator("p[role=status]")).toHaveText(
      "Thanks! You're on the list.",
    );
    await expect(form.getByLabel("Email address")).toHaveValue("");
  });

  // Uses the x-mock-fault header, which only next dev honours.
  test(
    "form: rate limit and server error messages",
    {
      tag: "@dev-only",
    },
    async ({ page }) => {
      let fault = "RATE_LIMITED";
      await page.route("**/api/newsletter/subscribe", (route) =>
        route.continue({
          headers: { ...route.request().headers(), "x-mock-fault": fault },
        }),
      );
      await page.goto("/", { waitUntil: "networkidle" });
      const form = page.getByRole("form", { name: "Be the first to know" });
      await form.getByLabel("Email address").fill("reader@example.com");
      await form.getByRole("button", { name: "Sign up" }).click();
      await expect(form.locator("p[role=status]")).toHaveText(
        "Too many tries. Please try again later.",
      );
      fault = "INTERNAL";
      await form.getByRole("button", { name: "Sign up" }).click();
      await expect(form.locator("p[role=status]")).toHaveText(
        "Something went wrong. Please try again.",
      );
    },
  );
});
