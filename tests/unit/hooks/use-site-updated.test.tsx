// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { UnrecognizedActionError } from "next/dist/client/components/unrecognized-action-error";

import { useErrorContent } from "@/hooks/i18n/use-error-content";
import { useToasts } from "@/hooks/ui/use-toasts";
import { createHttpClient } from "@/lib/http/create-http-client";
import { serverFunctionAdapter } from "@/lib/http/server-function-adapter";
import errors from "@/messages/en/errors.json";

const missing = Object.assign(new Error("gone"), { name: "ChunkLoadError" });
const rejected = (reason: unknown) =>
  window.dispatchEvent(
    Object.assign(new Event("unhandledrejection"), { reason }),
  );

afterEach(() => vi.restoreAllMocks());

// D-334: a tab from before an update asks for a reload, once, and never reloads by itself.
it("asks once when code is missing or a call is unknown", async () => {
  const { result } = renderHook(() => useToasts());
  act(() => void rejected(new Error("other")));
  expect(result.current.toasts).toHaveLength(0);
  act(() => void rejected(missing));
  act(() => void rejected(missing));
  expect(result.current.toasts).toMatchObject([
    { message: errors.updatedText, action: { label: errors.reload } },
  ]);
  act(() => result.current.dismiss(result.current.toasts[0]?.id ?? ""));
  const http = createHttpClient(
    undefined,
    serverFunctionAdapter(() =>
      Promise.reject(new UnrecognizedActionError("unknown")),
    ),
  );
  await act(() => http.post("/cart/items", {}).catch(() => null));
  expect(result.current.toasts).toHaveLength(1);
});

it("an error page offers a reload only when code is missing", () => {
  const retry = vi.fn();
  const own = { title: "Own", text: "Own text" };
  const content = (error: unknown) =>
    renderHook(() => useErrorContent({ error, retry }, own)).result.current;
  expect(content(missing)).toMatchObject({
    title: errors.updatedTitle,
    button: errors.reload,
  });
  const usual = content(new Error("other"));
  expect(usual).toMatchObject({ ...own, button: errors.retry });
  usual.onClick();
  expect(retry).toHaveBeenCalledOnce();
});
