import type { InternalAxiosRequestConfig } from "axios";

// Every browser request: an id to match client and server logs (§11.4).
export function requestInterceptor(config: InternalAxiosRequestConfig) {
  config.headers.set("x-request-id", crypto.randomUUID());
  return config;
}
