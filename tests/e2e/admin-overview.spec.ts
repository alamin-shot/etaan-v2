import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";

// The overview (plan 20 B): numbers in the server HTML, the chart by keyboard, no sideways scroll.
test.describe("admin overview", () => {
  test("cards, chart and lists are in the server HTML; bars have real widths", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    const html = await (await page.request.get(adminUrl(baseURL, "/"))).text();
    for (const text of ["Average order value", "Top products", "Low stock"]) {
      expect(html).toContain(text);
    }
    expect(html).toMatch(/<path d="M[\d.]+,[\d.]+L/);
    const low = page.getByRole("region", { name: "Low stock" });
    await expect(low.locator("rect").first()).toHaveAttribute(
      "width",
      /^[\d.]+%$/,
    );
  });

  test("what needs attention and the status rows open their lists", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    const attention = page.getByRole("region", { name: "Needs attention" });
    await expect(attention.getByRole("link")).toHaveCount(3);
    await attention.getByRole("link", { name: /Sold-out products/ }).click();
    await expect(page).toHaveURL(/\/products\?stock=out$/);
    await page.goBack();
    await page
      .getByRole("region", { name: "Orders by status" })
      .getByRole("link")
      .first()
      .click();
    await expect(page).toHaveURL(/\/orders\?status=\w+&from=[\d-]+&to=/);
  });

  test("chart: arrow keys read one day at a time; Tab away hides it", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    const slider = page.getByRole("slider", { name: "Revenue" });
    const last = await slider.getAttribute("aria-valuetext");
    expect(last).toMatch(/This period ৳[\d,]+, Previous period ৳[\d,]+/);
    await slider.focus();
    const dots = page
      .getByRole("region", { name: "Revenue" })
      .locator("circle");
    await expect(dots).toHaveCount(2);
    await slider.press("ArrowLeft");
    await expect(slider).not.toHaveAttribute("aria-valuetext", last ?? "");
    await slider.blur();
    await expect(dots).toHaveCount(0);
  });

  test("phone: no sideways scroll; the range buttons change the numbers", async ({
    page,
    baseURL,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.getByRole("button", { name: "Last 30 days" }).click();
    await page.waitForURL(/range=/);
    await expect(page.getByRole("slider", { name: "Revenue" })).toHaveAttribute(
      "max",
      "29",
    );
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(extra).toBeLessThanOrEqual(0);
  });
});
