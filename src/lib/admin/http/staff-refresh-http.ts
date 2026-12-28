import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";

// Its own instance, without the response interceptor: the staff refresh is never bucketed. A plain
// request to an address of proxy.ts, so it never makes the open page load again (D-334).
export const staffRefreshHttp = createHttpClient(undefined);
staffRefreshHttp.interceptors.request.use(requestInterceptor);
