import { z } from "zod";

import { mediaFileSchema } from "@/validations/api/admin/media-schemas";
import type { MediaFile } from "@/types/api/admin/media";
import type { MockStore } from "@/types/mocks/store";
import type { MockMediaRecord } from "@/types/mocks/media";

const recordSchema = z.object({
  status: z.enum(["pending", "ready"]),
  bytes: z.int().positive(),
  width: z.int().positive(),
  height: z.int().positive(),
  createdAt: z.string(),
  createdBy: z.string(),
});

const recordKey = (id: string) => `admin/media/${id}`;
const fileKey = (id: string) => `admin/media-files/${id}`;

// Photo uploads in the mock store (L1): a record per photo and its bytes beside it (base64 JSON,
// the store only keeps JSON). The real backend keeps files in its own storage (D-264).
export async function readMediaRecord(store: MockStore, id: string) {
  const parsed = recordSchema.safeParse(await store.get(recordKey(id)));
  return parsed.success ? parsed.data : undefined;
}

export const saveMediaRecord = (
  store: MockStore,
  id: string,
  record: MockMediaRecord,
  ttlSeconds?: number,
) => store.set(recordKey(id), record, ttlSeconds);

export async function readMediaFile(store: MockStore, id: string) {
  const parsed = mediaFileSchema.safeParse(await store.get(fileKey(id)));
  return parsed.success ? parsed.data : undefined;
}

export const saveMediaFile = (store: MockStore, id: string, file: MediaFile) =>
  store.set(fileKey(id), file);

export const mediaUrl = (id: string) => `/api/media/${id}`;
