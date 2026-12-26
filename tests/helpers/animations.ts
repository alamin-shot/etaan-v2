import type { Locator } from "@playwright/test";

// Waits until every finite CSS animation and transition on the element and inside it has ended,
// instead of sleeping a guessed number of milliseconds. Endless ones (marquee, loader) are skipped.
export async function animationsSettled(locator: Locator) {
  await locator.evaluate((element) =>
    Promise.allSettled(
      element
        .getAnimations({ subtree: true })
        .filter(
          (animation) =>
            animation.effect?.getComputedTiming().iterations !== Infinity,
        )
        .map((animation) => animation.finished),
    ),
  );
}
