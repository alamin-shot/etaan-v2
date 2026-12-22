// What Google's tag reads from the page.
declare global {
  interface Window {
    dataLayer?: unknown[];
    [flag: `ga-disable-${string}`]: boolean | undefined;
  }
}

export {};
