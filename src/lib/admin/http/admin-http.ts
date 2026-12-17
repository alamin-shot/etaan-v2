import { createAdminResponseInterceptor } from "@/lib/admin/http/admin-response-interceptor";
import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";

// Browser instance for the staff BFF (same origin, /api/admin only, §11.2).
export const adminHttp = createHttpClient("/api/admin");

adminHttp.interceptors.request.use(requestInterceptor);
adminHttp.interceptors.response.use(
  createAdminResponseInterceptor((config) => adminHttp.request(config)),
);
