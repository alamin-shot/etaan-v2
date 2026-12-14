import "server-only";

import { env } from "@/config/env";
import { createHttpClient } from "@/lib/http/create-http-client";

// Public, cacheable reads only: never attaches cookies or tokens (§11.10).
export const serverPublicHttp = createHttpClient(env.BACKEND_API_URL);
