import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";
import { serverFunctionAdapter } from "@/lib/http/server-function-adapter";
import { callShop } from "@/lib/server-functions/call-shop";

// Its own instance, without the response interceptor: the refresh call is never bucketed.
export const shopRefreshHttp = createHttpClient(
  undefined,
  serverFunctionAdapter(callShop),
);
shopRefreshHttp.interceptors.request.use(requestInterceptor);
