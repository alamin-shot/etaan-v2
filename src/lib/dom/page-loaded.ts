const IDLE_LIMIT_MS = 2_000;

function loaded() {
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise<void>((resolve) => {
    addEventListener("load", () => resolve(), { once: true });
  });
}

// Resolves when the page has loaded, its photos are painted (two frames) and the browser is idle, so
// later work never slows them down. Safari has no requestIdleCallback: there a short wait is enough.
export async function pageLoaded() {
  await loaded();
  await new Promise<void>((resolve) => {
    const whenIdle = () => {
      if ("requestIdleCallback" in window)
        requestIdleCallback(() => resolve(), { timeout: IDLE_LIMIT_MS });
      else setTimeout(resolve, 200);
    };
    requestAnimationFrame(() => requestAnimationFrame(whenIdle));
  });
}
