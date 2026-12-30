import "server-only";

import { env } from "@/config/env";

// Proves to the backend that a call comes from our server (D-288).
export const storefrontKey = env.STOREFRONT_API_KEY
  ? { "x-storefront-key": env.STOREFRONT_API_KEY }
  : {};
