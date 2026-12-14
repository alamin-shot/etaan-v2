import "server-only";

import { MESSAGE_LOADERS } from "@/lib/i18n/message-loaders";
import type { Locale } from "@/types/i18n/locale";
import type { Messages, Namespace } from "@/types/i18n/messages";

// Text for one namespace in one language (server only). Callers pass the locale (from
// getLocale() or a cached function's argument), so this also works inside 'use cache'.
export async function getDictionary<N extends Namespace>(
  locale: Locale,
  namespace: N,
): Promise<Messages[N]> {
  const loaded = await MESSAGE_LOADERS[locale][namespace]();
  return loaded.default;
}
