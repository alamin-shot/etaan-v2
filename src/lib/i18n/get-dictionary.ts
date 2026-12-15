import "server-only";

import { MESSAGE_LOADERS } from "@/lib/i18n/message-loaders";
import type { Messages, Namespace } from "@/types/i18n/messages";

// Text for one namespace (server only). The store is English-only (D-238); the loader layer stays
// so a language can be added again later. Works inside 'use cache'.
export async function getDictionary<N extends Namespace>(
  namespace: N,
): Promise<Messages[N]> {
  const loaded = await MESSAGE_LOADERS[namespace]();
  return loaded.default;
}
