// Product photos (D-264): what staff may pick and what the browser sends after shrinking it.
export const PHOTO_LIMITS = {
  perColour: 8,
  inputBytes: 20 * 1024 * 1024,
  // A 2,000 px WebP is usually well under 1 MB; anything bigger is refused (mock and contract).
  uploadBytes: 3 * 1024 * 1024,
  side: 2000,
  quality: 0.85,
  retryQuality: 0.7,
  alt: 200,
} as const;

// No HEIC: Windows browsers can't decode it without a package (D-264).
export const PHOTO_INPUT_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const PHOTO_UPLOAD_TYPE = "image/webp";
// The tab icon is a PNG: search engines and phones don't take WebP there (plan 27).
export const ICON_UPLOAD_TYPE = "image/png";
export const UPLOAD_TYPES = [PHOTO_UPLOAD_TYPE, ICON_UPLOAD_TYPE] as const;
export const ICON_SIDE = 512;

// Why a picked file was not added (shown next to the colour's photos).
export const PHOTO_ERRORS = [
  "badType",
  "tooBig",
  "tooMany",
  "unreadable",
  "noWebp",
  "uploadFailed",
] as const;

// What a photo of the library can belong to (plan 25 N).
export const MEDIA_USES = ["product", "category", "content"] as const;
