import { createHmac } from "node:crypto";

import { E2E_REVALIDATE_SECRET } from "../../playwright.config";

// Signature headers for POST /api/revalidate (D-153), as the real backend would send them.
export function signedHeaders(raw: string) {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const digest = createHmac("sha256", E2E_REVALIDATE_SECRET)
    .update(`${timestamp}.${raw}`)
    .digest("hex");
  return {
    "content-type": "application/json",
    "x-timestamp": timestamp,
    "x-signature": `sha256=${digest}`,
  };
}
