"use client";

import { useState } from "react";

import { checkPhotoFile } from "@/lib/media/check-photo-file";
import type {
  FormPhoto,
  PhotoUploadsState,
} from "@/types/hooks/admin-product-photos";
import type { PhotoUpload, UploadKind } from "@/types/media/photo-upload";

// Loaded with the first photo: opening the editor stays light (D-277).
const service = () => import("@/services/admin/media");
const prepare = async (kind: UploadKind, file: File) =>
  kind === "icon"
    ? (await import("@/lib/media/prepare-icon")).prepareIcon(file)
    : (await import("@/lib/media/prepare-photo")).preparePhoto(file);

// Picked files → shrunk in the browser → uploaded → confirmed → added to the form (D-264), one at
// a time. Failures stay in the list with their reason until dismissed.
export function usePhotoUploads(
  onAdded: (photo: FormPhoto) => void,
  kind: UploadKind = "photo",
): PhotoUploadsState {
  const [uploads, setUploads] = useState<PhotoUpload[]>([]);
  const patch = (key: string, change: Partial<PhotoUpload>) =>
    setUploads((list) =>
      list.map((item) => (item.key === key ? { ...item, ...change } : item)),
    );
  const failed = (key: string, error: PhotoUpload["error"]) =>
    patch(key, { stage: "failed", error });

  async function run(job: PhotoUpload, file: File) {
    const prepared = await prepare(kind, file);
    if (!prepared.ok) return failed(job.key, prepared.error);
    patch(job.key, { stage: "uploading" });
    const { confirmUpload, requestUpload, sendPhoto } = await service();
    const { blob, type, width, height } = prepared.photo;
    const target = await requestUpload({
      contentType: type,
      bytes: blob.size,
      width,
      height,
    });
    const sent =
      target.ok &&
      (await sendPhoto(target.data, blob, (percent) =>
        patch(job.key, { percent }),
      ));
    const stored =
      sent && target.ok ? await confirmUpload(target.data.mediaId) : null;
    if (!stored?.ok) return failed(job.key, "uploadFailed");
    setUploads((list) => list.filter((item) => item.key !== job.key));
    onAdded({ ...stored.data, colour: job.colour, alt: "" });
  }

  async function add(colour: string, files: File[], room: number) {
    const jobs = files.map((file, i) => {
      const error = i >= room ? "tooMany" : checkPhotoFile(file);
      const job: PhotoUpload = {
        key: crypto.randomUUID(),
        colour,
        name: file.name,
        stage: error ? "failed" : "preparing",
        percent: 0,
        error,
      };
      return { job, file };
    });
    setUploads((list) => [...list, ...jobs.map(({ job }) => job)]);
    for (const { job, file } of jobs) if (!job.error) await run(job, file);
  }

  return {
    uploads,
    add: (colour, files, room) => void add(colour, files, room),
    dismiss: (key) =>
      setUploads((list) => list.filter((item) => item.key !== key)),
  };
}
