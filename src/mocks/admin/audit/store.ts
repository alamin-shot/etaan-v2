import { z } from "zod";

import { seedAudit } from "@/mocks/admin/audit/seed";
import { newId } from "@/mocks/helpers/secure-token";
import { auditEntrySchema } from "@/validations/api/admin/audit-schemas";
import type { AuditEntry } from "@/types/api/admin/overview";
import type { NewAuditEntry } from "@/types/mocks/admin";
import type { MockStore } from "@/types/mocks/store";

// The mock audit log (D-150): newest first, the last 200 entries, kept 7 days (D-226). A fresh
// store starts with a few sample entries so "Recent activity" is never empty in a demo.
const KEY = "admin/audit/log";
const MAX_ENTRIES = 200;
const TTL_S = 7 * 24 * 60 * 60;
const listSchema = z.array(auditEntrySchema);

export async function readAudit(store: MockStore, now: Date) {
  const parsed = listSchema.safeParse(await store.get(KEY));
  return parsed.success ? parsed.data : seedAudit(now);
}

// Writes run one after another: the log is one key, and parallel read-change-write rounds would
// lose entries (and on Windows two renames onto one file fail). One mock process = one queue.
let queue: Promise<unknown> = Promise.resolve();

export function writeAudit(store: MockStore, entry: NewAuditEntry) {
  const write = async () => {
    const now = new Date();
    const full: AuditEntry = {
      ...entry,
      id: newId("aud"),
      at: now.toISOString(),
    };
    const list = await readAudit(store, now);
    await store.set(KEY, [full, ...list].slice(0, MAX_ENTRIES), TTL_S);
  };
  const done = queue.then(write, write);
  queue = done.catch(() => undefined);
  return done;
}
