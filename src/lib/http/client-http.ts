import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";
import { createResponseInterceptor } from "@/lib/http/response-interceptor";
import { serverFunctionAdapter } from "@/lib/http/server-function-adapter";
import { callShop } from "@/lib/server-functions/call-shop";

// The shop's browser instance: our own server only (§11.2, D-297). Expired access tokens are
// refreshed and the request replayed through the bucket (§12).
export const clientHttp = createHttpClient(
  undefined,
  serverFunctionAdapter(callShop),
);

clientHttp.interceptors.request.use(requestInterceptor);
clientHttp.interceptors.response.use(
  createResponseInterceptor((config) => clientHttp.request(config)),
);
