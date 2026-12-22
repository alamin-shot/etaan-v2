import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { retryBusy } from "@/mocks/store/retry-busy";
import { assertStoreKey, clampTtl } from "@/mocks/store/store-key";
import type { MockStore, StoredEntry } from "@/types/mocks/store";

function isEntry(value: unknown): value is StoredEntry {
  return typeof value === "object" && value !== null && "value" in value;
}

// Local mock store: one JSON file per key under `dir` (gitignored `.mock-store/`, D-015). Writes go
// to a temp file first and are renamed into place, so a crash never leaves half a file. Survives
// restarts; expired entries read as missing and are removed.
export function createFileStore(dir: string): MockStore {
  const fileOf = (key: string) =>
    `${path.join(dir, ...assertStoreKey(key))}.json`;

  async function del(key: string) {
    await retryBusy(() => rm(fileOf(key), { force: true }));
  }

  return {
    async get(key) {
      const file = fileOf(key);
      let text: string;
      try {
        text = await retryBusy(() => readFile(file, "utf8"));
      } catch {
        return undefined;
      }
      const entry: unknown = JSON.parse(text);
      if (!isEntry(entry)) return undefined;
      if (entry.expiresAt !== null && entry.expiresAt <= Date.now()) {
        await del(key);
        return undefined;
      }
      return entry.value;
    },
    async set(key, value, ttlSeconds) {
      const file = fileOf(key);
      const entry: StoredEntry = {
        value,
        expiresAt: Date.now() + clampTtl(ttlSeconds) * 1000,
      };
      await mkdir(path.dirname(file), { recursive: true });
      const temp = `${file}.${randomUUID()}.tmp`;
      await writeFile(temp, JSON.stringify(entry), "utf8");
      await retryBusy(() => rename(temp, file));
    },
    del,
  };
}
