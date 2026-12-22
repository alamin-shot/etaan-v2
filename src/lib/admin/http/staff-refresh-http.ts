import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";
import { serverFunctionAdapter } from "@/lib/http/server-function-adapter";
import { callStaff } from "@/lib/server-functions/call-staff";

// Its own instance, without the response interceptor: the staff refresh is never bucketed.
export const staffRefreshHttp = createHttpClient(
  undefined,
  serverFunctionAdapter(callStaff),
);
staffRefreshHttp.interceptors.request.use(requestInterceptor);
