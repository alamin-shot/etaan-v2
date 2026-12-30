// Videos of the home page banners (BACKEND-VIDEO, D-344).
export const VIDEO_LIMITS = {
  bytes: 200 * 1024 * 1024,
  // A Server Function takes 4 MB at most (next.config.ts), so the file goes in pieces.
  partBytes: 3 * 1024 * 1024,
  alt: 200,
} as const;

export const VIDEO_TYPES = ["video/mp4", "video/quicktime"] as const;
export const VIDEO_PART_TYPE = "application/octet-stream";
// The endings too: some computers don't know the type of a .mov file.
export const VIDEO_INPUT_TYPES = [...VIDEO_TYPES, ".mp4", ".mov"] as const;

export const VIDEO_STATUSES = ["processing", "ready", "failed"] as const;
/** Why the backend could not use a file. */
export const VIDEO_PROBLEMS = ["notVideo", "tooLong", "failed"] as const;
/** Why a file never got there. */
export const VIDEO_UPLOAD_ERRORS = [
  "badType",
  "tooBig",
  "uploadFailed",
  "unavailable",
] as const;

export const VIDEO_TRIES = 4;
export const VIDEO_RETRY_MS = 1_500;
export const VIDEO_POLL_MS = 5_000;
