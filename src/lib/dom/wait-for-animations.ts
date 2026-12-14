// Resolves when the element's CSS animations (including ::backdrop) finish; at once when there are none
// (reduced motion, or browsers/jsdom without getAnimations).
export async function waitForAnimations(element: Element) {
  if (typeof element.getAnimations !== "function") return;
  const animations = element.getAnimations({ subtree: true });
  await Promise.allSettled(animations.map((animation) => animation.finished));
}
