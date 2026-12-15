import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";
import { createResponseInterceptor } from "@/lib/http/response-interceptor";

// Browser instance: same-origin /api only (§11.2). Expired access tokens are refreshed and the
// request replayed through the bucket (§12).
export const clientHttp = createHttpClient("/api");

clientHttp.interceptors.request.use(requestInterceptor);
clientHttp.interceptors.response.use(
  createResponseInterceptor((config) => clientHttp.request(config)),
);
