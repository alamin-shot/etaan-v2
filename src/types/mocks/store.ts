// Per-session mock store (D-015, D-226): JSON values under "/"-separated keys, each with an optional
// lifetime. Local runs use files; a Vercel preview uses Upstash Redis.
export type MockStoreConfig =
  { kind: "file"; dir: string } | { kind: "redis"; url: string; token: string };

export type MockStore = {
  get: (key: string) => Promise<unknown>;
  set: (key: string, value: unknown, ttlSeconds?: number) => Promise<void>;
  del: (key: string) => Promise<void>;
};

// What a stored file holds: the value and when it stops counting (epoch ms), if ever.
export type StoredEntry = { value: unknown; expiresAt: number | null };

// The few Redis calls the store needs, so tests can pass an in-memory fake.
export type RedisLike = {
  get: (key: string) => Promise<unknown>;
  set: (
    key: string,
    value: string,
    options: { ex: number },
  ) => Promise<unknown>;
  del: (key: string) => Promise<unknown>;
};
