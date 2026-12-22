export type MemoryLimits = { freshMs: number; usableMs: number };

// A value kept in this server's memory. `null` = it could never be loaded yet.
export type Memory<T> = {
  current: () => Promise<T | null>;
  recheck: () => Promise<T | null>;
};
