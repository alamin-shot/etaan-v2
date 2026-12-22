// Content, product details and categories (D-299). Changes made in our admin show at once; changes
// made on the backend's side are picked up after at most 5 minutes, in the background: visitors
// never wait for it. An entry nobody asked for stays usable for a day.
export const CONTENT_LIFE = {
  stale: 300,
  revalidate: 300,
  expire: 86_400,
} as const;

// The lists proxy.ts keeps in memory: up to 10 s old they are used as they are, up to 60 s they are
// used while a new one loads, after that the visitor waits for the new one (3 s at most).
export const CATALOG_MEMORY = { freshMs: 10_000, usableMs: 60_000 } as const;
export const CONTENT_MEMORY = {
  freshMs: 300_000,
  usableMs: 86_400_000,
} as const;

export const MEMORY_MAX_WAIT_MS = 3_000;
// Unknown addresses wait for a newer list, loaded at most this often.
export const MEMORY_RECHECK_GAP_MS = 1_000;
