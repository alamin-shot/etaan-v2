import { AxiosError, CanceledError } from "axios";
import { describe, expect, it } from "vitest";

import { errorFromBody, normalizeError } from "@/lib/http/normalize-error";

describe("error normalizer", () => {
  it("keeps the backend error envelope", () => {
    const body = {
      error: {
        status: 409,
        code: "OUT_OF_STOCK",
        message: "x",
        requestId: "r1",
      },
    };
    expect(errorFromBody(409, body)).toMatchObject({
      code: "OUT_OF_STOCK",
      requestId: "r1",
      isNetwork: false,
    });
  });

  it("maps an unknown 5xx body to INTERNAL", () => {
    expect(errorFromBody(502, "<html>")).toMatchObject({
      status: 502,
      code: "INTERNAL",
    });
  });

  it("marks cancelled and network failures", () => {
    expect(normalizeError(new CanceledError())).toMatchObject({
      isCancelled: true,
    });
    expect(normalizeError(new AxiosError("down"))).toMatchObject({
      code: "UNAVAILABLE",
      isNetwork: true,
    });
    expect(normalizeError(new Error("bug"))).toMatchObject({
      code: "INTERNAL",
      isNetwork: false,
    });
  });
});
