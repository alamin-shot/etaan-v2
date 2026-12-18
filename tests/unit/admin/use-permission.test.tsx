import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { usePermission } from "@/hooks/admin/common/use-permission";
import { AdminSessionProvider } from "@/store/provider/AdminSessionProvider";

const viewer = {
  id: "stf_7",
  name: "Demo Viewer",
  email: "viewer@staff.test",
  role: "viewer" as const,
  permissions: ["products.view", "overview.view"],
  theme: null,
};

// A2 batch 2: a UI hint only (plan 07 §4); the server checks every request.
describe("usePermission", () => {
  it("answers from the signed-in staff member's codes", () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <AdminSessionProvider init={viewer}>{children}</AdminSessionProvider>
    );
    const { result } = renderHook(() => usePermission(), { wrapper });
    expect(result.current("products.view")).toBe(true);
    expect(result.current("products.edit")).toBe(false);
  });
});
