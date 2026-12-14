const NEAR_MARGIN = "400px";

// Calls `run` once, when the element comes near the screen or gets focus. Returns a stop function.
export function whenNear(element: Element, run: () => void) {
  const controller = new AbortController();
  const { signal } = controller;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) fire();
    },
    { rootMargin: NEAR_MARGIN },
  );
  const stop = () => {
    observer.disconnect();
    controller.abort();
  };
  const fire = () => {
    stop();
    run();
  };
  observer.observe(element);
  element.addEventListener("focusin", fire, { signal });
  return stop;
}
