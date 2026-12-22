import { beforeEach, describe, expect, it, vi } from "vitest";

import { createHttpClient } from "@/lib/http/create-http-client";
import { serverFunctionAdapter } from "@/lib/http/server-function-adapter";
import { normalizeError } from "@/lib/http/normalize-error";
import type { ServerFunction } from "@/types/server-functions/server-call";

const run = vi.fn<ServerFunction>();
const http = createHttpClient(undefined, serverFunctionAdapter(run));
const failure = (work: Promise<unknown>) =>
  work.then(() => null, normalizeError);

beforeEach(() => {
  run.mockReset();
});

describe("serverFunctionAdapter (D-297)", () => {
  it("sends method, address with its query, JSON body and the two ids", async () => {
    run.mockResolvedValue({ status: 200, body: { data: 1 } });
    const response = await http.request({
      method: "POST",
      url: "/cart/items",
      params: { size: ["M", "L"], q: "a b" },
      data: { qty: 1 },
      headers: { "Idempotency-Key": "k", "x-request-id": "request-1" },
    });
    expect(response).toMatchObject({ status: 200, data: { data: 1 } });
    expect(run).toHaveBeenCalledWith({
      method: "POST",
      url: "/cart/items?size=M&size=L&q=a+b",
      body: '{"qty":1}',
      requestId: "request-1",
      idempotencyKey: "k",
    });
  });

  it("sends a photo as it is", async () => {
    run.mockResolvedValue({ status: 204, body: undefined });
    const photo = new Blob(["x"], { type: "image/webp" });
    await http.put("/media/med_1/upload", photo);
    expect(run.mock.calls[0]?.[0].body).toBe(photo);
  });

  it("error statuses are answers, a failed post is a network error", async () => {
    run.mockResolvedValueOnce({ status: 409, body: { error: {} } });
    expect((await http.get("/cart")).status).toBe(409);
    run.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    expect(await failure(http.get("/cart"))).toMatchObject({ isNetwork: true });
  });

  it("cancelling and running out of time both stop the wait", async () => {
    run.mockReturnValue(new Promise(() => {}));
    const controller = new AbortController();
    const cancelled = failure(
      http.get("/search/suggest", { signal: controller.signal }),
    );
    await vi.waitFor(() => expect(run).toHaveBeenCalled());
    controller.abort();
    expect(await cancelled).toMatchObject({ isCancelled: true });
    expect(await failure(http.get("/cart", { timeout: 5 }))).toMatchObject({
      isNetwork: true,
    });
  });
});
