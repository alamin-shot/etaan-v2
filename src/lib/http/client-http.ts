import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";

// Browser instance: same-origin /api only (§11.2). The 401 → refresh bucket path is added in M5.
export const clientHttp = createHttpClient("/api");

clientHttp.interceptors.request.use(requestInterceptor);
