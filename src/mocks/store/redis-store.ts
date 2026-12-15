import { assertStoreKey, clampTtl } from "@/mocks/store/store-key";
import type { MockStore, RedisLike } from "@/types/mocks/store";

const PREFIX = "mock";

// Preview mock store in Upstash Redis (D-226): every key expires, at most after 7 days.
// Values are stored as JSON text and parsed back on read.
export function createRedisStore(redis: RedisLike): MockStore {
  const keyOf = (key: string) => [PREFIX, ...assertStoreKey(key)].join(":");
  return {
    async get(key) {
      const raw = await redis.get(keyOf(key));
      if (raw === null || raw === undefined) return undefined;
      return typeof raw === "string" ? JSON.parse(raw) : raw;
    },
    async set(key, value, ttlSeconds) {
      await redis.set(keyOf(key), JSON.stringify(value), {
        ex: clampTtl(ttlSeconds),
      });
    },
    async del(key) {
      await redis.del(keyOf(key));
    },
  };
}
