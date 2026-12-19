import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";

// Staff cookies on the shared domain (D-269): __Secure- names, Path=/admin, Secure, Strict; the
// browser never sends them to shop pages. A link opened from another site still lands signed in,
// after one same-site reload.
test.describe("admin cookies", () => {
  test("are scoped to /admin and never reach shop pages", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    const staff = (await page.context().cookies()).filter((c) =>
      c.name.includes("adm_"),
    );
    expect(staff.map((c) => c.name).sort()).toEqual([
      "__Secure-adm_at",
      "__Secure-adm_rt",
      "__Secure-adm_sx",
    ]);
    for (const cookie of staff) {
      expect(cookie).toMatchObject({
        path: "/admin",
        secure: true,
        sameSite: "Strict",
        httpOnly: cookie.name !== "__Secure-adm_sx",
      });
    }

    const sent: string[] = [];
    page.on("request", async (request) => {
      const path = new URL(request.url()).pathname;
      if (path.startsWith("/admin")) return;
      const cookie = (await request.allHeaders()).cookie ?? "";
      if (cookie.includes("adm_")) sent.push(path);
    });
    await page.goto(`${baseURL}/`);
    await page.goto(`${baseURL}/c/men/shirts`);
    await page.goto(`${baseURL}/p/shirt-dress`);
    await page.waitForLoadState("networkidle");
    expect(sent).toEqual([]);
    expect(await page.evaluate(() => document.cookie.includes("adm_"))).toBe(
      false,
    );
  });

  test("a link from another site lands on the page after one reload", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    // 127.0.0.1 is a different site from localhost: the click is a cross-site navigation.
    const other = new URL(baseURL ?? "");
    other.hostname = "127.0.0.1";
    await page.goto(`${other.origin}/robots.txt`);
    await page.evaluate(
      (href) => {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = "Open in admin";
        document.body.append(link);
      },
      adminUrl(baseURL, "/products"),
    );
    await page.getByRole("link", { name: "Open in admin" }).click();
    await expect(page).toHaveURL(adminUrl(baseURL, "/products"));
    await expect(
      page.getByRole("heading", { level: 1, name: "Products" }),
    ).toBeVisible();
  });
});
