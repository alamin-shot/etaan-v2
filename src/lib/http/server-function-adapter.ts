import axios, { AxiosError, isCancel } from "axios";
import type { AxiosAdapter } from "axios";
import { unstable_isUnrecognizedActionError as isOldVersion } from "next/navigation";

import { SITE_UPDATED_EVENT } from "@/constants/site-updated";
import { abortable } from "@/lib/http/abortable";
import { withBotCheck } from "@/lib/security/with-bot-check";
import { serverCallSchema } from "@/validations/server-functions/server-call-schema";
import type { ServerFunction } from "@/types/server-functions/server-call";

const text = (value: unknown) =>
  typeof value === "string" ? value : undefined;

// How the browser's axios instances reach our server (D-297): a Next.js Server Function instead of
// an address, so there is no /api. The interceptors, retries and refresh bucket work as before.
export function serverFunctionAdapter(run: ServerFunction): AxiosAdapter {
  return async (config) => {
    const call = serverCallSchema.parse({
      method: (config.method ?? "get").toUpperCase(),
      url: axios.getUri(config),
      body: config.data ?? undefined,
      requestId: text(config.headers.get("x-request-id")),
      idempotencyKey: text(config.headers.get("Idempotency-Key")),
    });
    try {
      const { status, body } = await abortable(
        withBotCheck(config.url, () => run(call)),
        config,
      );
      return { status, data: body, statusText: "", headers: {}, config };
    } catch (error) {
      if (isCancel(error) || error instanceof AxiosError) throw error;
      if (isOldVersion(error))
        window.dispatchEvent(new Event(SITE_UPDATED_EVENT));
      throw new AxiosError("Network Error", "ERR_NETWORK", config);
    }
  };
}
