import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { remember } from "@/lib/cache/remember";
import type { Result } from "@/types/api/result";

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ after: (work: () => unknown) => work() }));

const ok = (data: string): Result<string> => ({
  ok: true,
  data,
  meta: undefined,
});
const down: Result<string> = {
  ok: false,
  error: {
    status: 503,
    code: "UNAVAILABLE",
    message: "",
    isNetwork: true,
    isCancelled: false,
  },
};
const LIMITS = { freshMs: 10_000, usableMs: 60_000 };
const load = vi.fn<() => Promise<Result<string>>>();

beforeEach(() => {
  vi.useFakeTimers();
  load.mockReset().mockResolvedValue(ok("one"));
});
afterEach(() => {
  vi.useRealTimers();
});

describe("remember: public data in the server's memory (D-299)", () => {
  it("many visitors at once cause one load; for 10 s nobody asks again", async () => {
    const memory = remember(load, LIMITS);
    expect(await Promise.all([memory.current(), memory.current()])).toEqual([
      "one",
      "one",
    ]);
    vi.advanceTimersByTime(9_000);
    await memory.current();
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("10–60 s old: used as it is while a new one loads; older: waits for the new one", async () => {
    const memory = remember(load, LIMITS);
    await memory.current();
    load.mockResolvedValue(ok("two"));
    vi.advanceTimersByTime(11_000);
    expect(await memory.current()).toBe("one");
    await vi.advanceTimersByTimeAsync(0);
    expect(await memory.current()).toBe("two");
    load.mockResolvedValue(ok("three"));
    vi.advanceTimersByTime(61_000);
    expect(await memory.current()).toBe("three");
  });

  it("backend down: the last good value stays, and the next try waits", async () => {
    const memory = remember(load, LIMITS);
    await memory.current();
    load.mockResolvedValue(down);
    vi.advanceTimersByTime(120_000);
    expect(await memory.current()).toBe("one");
    expect(await memory.current()).toBe("one");
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("a backend that never answers holds a visitor for 3 s at most", async () => {
    load.mockReturnValue(new Promise(() => {}));
    const answer = remember(load, LIMITS).current();
    await vi.advanceTimersByTimeAsync(3_000);
    expect(await answer).toBeNull();
  });

  it("recheck always brings a newer list, loaded once a second at most", async () => {
    const memory = remember(load, LIMITS);
    await memory.current();
    load.mockResolvedValue(ok("two"));
    const answers = Promise.all([memory.recheck(), memory.recheck()]);
    await vi.advanceTimersByTimeAsync(900);
    expect(load).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(100);
    expect(await answers).toEqual(["two", "two"]);
    expect(load).toHaveBeenCalledTimes(2);
  });
});
