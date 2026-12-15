import { Redis } from "@upstash/redis";

import { createFileStore } from "@/mocks/store/file-store";
import { createRedisStore } from "@/mocks/store/redis-store";
import type { MockStore, MockStoreConfig } from "@/types/mocks/store";

let cached: { id: string; store: MockStore } | undefined;

// One store per server process and config (the resolver passes the config, D-001).
export function getMockStore(config: MockStoreConfig): MockStore {
  const id =
    config.kind === "file" ? `file:${config.dir}` : `redis:${config.url}`;
  if (cached?.id === id) return cached.store;
  const store =
    config.kind === "file"
      ? createFileStore(config.dir)
      : createRedisStore(
          new Redis({
            url: config.url,
            token: config.token,
            automaticDeserialization: false,
          }),
        );
  cached = { id, store };
  return store;
}
