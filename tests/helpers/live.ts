import { expect, type Locator } from "@playwright/test";

// Waits until React has taken over an element, then returns it. A press before that does nothing (on
// purpose, see form-before-scripts.spec.ts), and a quiet network is no proof under full load.
export async function live(target: Locator) {
  await expect
    .poll(
      () =>
        target.evaluate((element) =>
          Object.keys(element).some((key) => key.startsWith("__reactProps")),
        ),
      // WebKit needs more than the usual 5 s while the whole suite runs beside it.
      { timeout: 15_000 },
    )
    .toBe(true);
  return target;
}
