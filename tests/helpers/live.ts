import { expect, type Locator } from "@playwright/test";

// Waits until React has taken over an element, then returns it. A press before that does nothing (on
// purpose, see form-before-scripts.spec.ts), and a quiet network is no proof under full load.
export async function live(target: Locator) {
  await expect
    .poll(() =>
      target.evaluate((element) =>
        Object.keys(element).some((key) => key.startsWith("__reactProps")),
      ),
    )
    .toBe(true);
  return target;
}
