import { expect, test } from "@playwright/test";

test.describe("newsletter sign-up (D-145, D-213)", () => {
  test("handler: origin check, server-side validation, 204 on success", async ({
    request,
    baseURL,
  }) => {
    const ownOrigin = new URL(baseURL ?? "http://localhost").origin;
    const send = (data: unknown, origin = ownOrigin) =>
      request.post("/api/newsletter/subscribe", { data, headers: { origin } });
    expect(
      (
        await send(
          { email: "a@example.com", locale: "en" },
          "https://evil.example",
        )
      ).status(),
    ).toBe(403);
    const invalid = await send({ email: "nope", locale: "en" });
    expect(invalid.status()).toBe(422);
    expect((await invalid.json()).error.fieldErrors).toEqual({
      email: ["INVALID"],
    });
    expect(
      (await send({ email: "a@example.com", locale: "bn" })).status(),
    ).toBe(204);
  });

  test("form: success message, read out by screen readers", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });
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
    "form: rate limit and server error messages in Bangla",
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
      await page.goto("/bn", { waitUntil: "networkidle" });
      const form = page.getByRole("form", { name: "সবার আগে জানুন" });
      await form.getByLabel("ইমেইল ঠিকানা").fill("reader@example.com");
      await form.getByRole("button", { name: "সাইন আপ" }).click();
      await expect(form.locator("p[role=status]")).toHaveText(
        "অনেকবার চেষ্টা করা হয়েছে। একটু পরে আবার চেষ্টা করুন।",
      );
      fault = "INTERNAL";
      await form.getByRole("button", { name: "সাইন আপ" }).click();
      await expect(form.locator("p[role=status]")).toHaveText(
        "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।",
      );
    },
  );
});
