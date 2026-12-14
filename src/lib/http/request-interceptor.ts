import type { InternalAxiosRequestConfig } from "axios";

// Every browser request: an id to match client and server logs, and the page language (§11.4).
export function requestInterceptor(config: InternalAxiosRequestConfig) {
  config.headers.set("x-request-id", crypto.randomUUID());
  const language =
    typeof document === "undefined" ? "" : document.documentElement.lang;
  if (language) config.headers.set("Accept-Language", language);
  return config;
}
