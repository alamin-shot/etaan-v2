// Prices reach the UI as whole Taka (D-202). Paisa here means a server or mock bug: warn in development only.
export function warnIfPaisa(poisha: number) {
  if (process.env.NODE_ENV === "production" || Number.isInteger(poisha / 100))
    return;
  // eslint-disable-next-line no-console -- dev-only signal requested in D-202
  console.warn(
    `[money] ${poisha} poisha is not whole Taka; the server must round prices (D-202).`,
  );
}
