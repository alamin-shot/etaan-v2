import { createAdminResponseInterceptor } from "@/lib/admin/http/admin-response-interceptor";
import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";
import { serverFunctionAdapter } from "@/lib/http/server-function-adapter";
import { callStaff } from "@/lib/server-functions/call-staff";

// The staff console's browser instance: our own server only (§11.2, D-297).
export const adminHttp = createHttpClient(
  undefined,
  serverFunctionAdapter(callStaff),
);

adminHttp.interceptors.request.use(requestInterceptor);
adminHttp.interceptors.response.use(
  createAdminResponseInterceptor((config) => adminHttp.request(config)),
);
