import { expect, test } from "@playwright/test";

import { live } from "../helpers/live";

// "Add to bag" pressed right after the size, before React shows the new choice, must still add it
// (D-302): the press used to vanish without a message, about 1 time in 15 in Safari's engine.
test("a press right after choosing the size still adds it", async ({
  page,
}) => {
  await page.goto("/p/oxford-shirt");
  await live(page.getByRole("button", { name: "Add to bag" }));
  await page.evaluate(() => {
    const seen = (el: Element) => el.getClientRects().length > 0;
    const labels = [...document.querySelectorAll("[role=radiogroup] label")];
    const size = labels.find((el) => seen(el) && /^M/.test(el.textContent));
    const buttons = [...document.querySelectorAll("button")];
    const add = buttons.find((el) => /add to bag/i.test(el.textContent));
    if (size instanceof HTMLElement) size.click();
    add?.click();
  });
  const bag = page.getByRole("dialog", { name: "Your bag" });
  await expect(bag.getByText("White · M")).toBeVisible();
});
