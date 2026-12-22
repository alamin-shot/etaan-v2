import { act, renderHook } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { useCodeSentStoreBase } from "@/store/auth/code-sent-store";
import type { OtpTarget } from "@/types/api/auth";

const phone = { channel: "sms", phone: "+8801712345678" } as const;
const other = { channel: "sms", phone: "+8801712345679" } as const;
const open = (scope = "login") => renderHook(() => useOtpStep(scope)).result;
// A reload: memory is empty, only sessionStorage is left.
const reload = () => {
  const saved = sessionStorage.getItem("etaan-code-sent") ?? "";
  useCodeSentStoreBase.setState({ waits: {} });
  sessionStorage.setItem("etaan-code-sent", saved);
};

beforeEach(() => {
  vi.useFakeTimers();
  useCodeSentStoreBase.setState({ waits: {} });
});

const send = () => {
  const step = open();
  act(() => step.current.sent(phone, 60));
  return step;
};
const reopen = (step: ReturnType<typeof open>, target: OtpTarget = phone) => {
  let answer = false;
  act(() => (answer = step.current.reopen(target)));
  return answer;
};

it("after a reload the step opens again with the time that is left", () => {
  send();
  vi.advanceTimersByTime(20_000);
  reload();
  const step = open();
  expect(step.current.target).toBeNull();
  expect(reopen(step)).toBe(true);
  expect(step.current.target).toEqual(phone);
  expect(step.current.seconds).toBe(40);
});

it("asks for a new code after 60 s, for another number or another purpose", () => {
  send();
  expect(reopen(open(), other)).toBe(false);
  expect(reopen(open("contact"))).toBe(false);
  vi.advanceTimersByTime(60_000);
  expect(reopen(open())).toBe(false);
});

it("a used code is never offered again, and an open step always resends", () => {
  const step = send();
  expect(reopen(step)).toBe(false);
  act(() => step.current.used());
  expect(reopen(open())).toBe(false);
});

it("the phone number is never stored", () => {
  send();
  const saved = sessionStorage.getItem("etaan-code-sent") ?? "";
  expect(saved).toContain("login:");
  expect(saved).not.toContain("1712345678");
});
