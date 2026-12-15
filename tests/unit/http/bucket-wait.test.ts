import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { AxiosHeaders } from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BUCKET_MAX_WAIT_MS } from "@/constants/auth/session";
import {
  addToBucket,
  bucketSize,
  flushBucket,
} from "@/lib/http/refresh/bucket";

const config: InternalAxiosRequestConfig = {
  headers: new AxiosHeaders(),
  url: "/x",
};
const response: AxiosResponse = {
  config,
  status: 401,
  statusText: "",
  headers: {},
  data: { error: { status: 401, code: "TOKEN_EXPIRED", message: "x" } },
};

afterEach(() => vi.useRealTimers());

describe("bucket limits (§12.4)", () => {
  it("a request waits at most 20 s, then fails and leaves the bucket", async () => {
    vi.useFakeTimers();
    const waiting = addToBucket(config, response);
    expect(bucketSize()).toBe(1);
    vi.advanceTimersByTime(BUCKET_MAX_WAIT_MS);
    await expect(waiting).rejects.toMatchObject({ response: { status: 401 } });
    expect(bucketSize()).toBe(0);
  });

  it("flush replays with the retried flag", async () => {
    const replay = vi.fn(async (c: InternalAxiosRequestConfig) => ({
      ...response,
      config: c,
      status: 200,
    }));
    const waiting = addToBucket(config, response);
    flushBucket(true, replay);
    expect((await waiting).status).toBe(200);
    expect(replay.mock.calls[0]?.[0].retried).toBe(true);
    expect(bucketSize()).toBe(0);
  });
});
