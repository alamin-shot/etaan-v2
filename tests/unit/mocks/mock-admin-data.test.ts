import { describe, expect, it } from "vitest";

import {
  adminGet,
  codeOf,
  dataOf,
  staffSignIn,
} from "../../helpers/mock-admin";
import { testRouter } from "../../helpers/mock-router";
import { overviewSchema } from "@/validations/api/admin/overview-schemas";
import { demoStaffAccountsSchema } from "@/validations/api/admin/auth-schemas";

describe("mock admin data (plan 16 §5–6)", () => {
  it("the overview matches its contract and is stable for the same range", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const first = await adminGet("/admin/overview", tokens.accessToken, {
      range: "30d",
    });
    const second = await adminGet("/admin/overview", tokens.accessToken, {
      range: "30d",
    });
    const overview = overviewSchema.parse(dataOf(first.body));
    expect(overview.kpis.map((kpi) => kpi.key)).toEqual([
      "sales",
      "orders",
      "aov",
      "returnRate",
      "codDue",
    ]);
    expect(overview.revenue).toHaveLength(30);
    expect(overview.topProducts).toHaveLength(5);
    expect(dataOf(second.body)).toEqual(dataOf(first.body));
  });

  it("a bad custom range is a 422; no token is a 401", async () => {
    const { tokens } = await staffSignIn();
    const bad = await adminGet("/admin/overview", tokens.accessToken, {
      range: "custom",
      from: "2026-12-10",
      to: "2026-12-01",
    });
    expect(bad.status).toBe(422);
    expect(codeOf((await adminGet("/admin/overview")).body)).toBe(
      "UNAUTHENTICATED",
    );
  });

  it("the audit list needs audit.view: Viewer 403, Owner 200 (D-149)", async () => {
    const viewer = await staffSignIn("viewer@staff.test");
    expect(
      (await adminGet("/admin/audit", viewer.tokens.accessToken)).status,
    ).toBe(403);
    const owner = await staffSignIn();
    expect(
      (await adminGet("/admin/audit", owner.tokens.accessToken)).status,
    ).toBe(200);
  });

  it("the theme is saved per staff member (D-156)", async () => {
    const { tokens } = await staffSignIn("content@staff.test");
    const res = await testRouter({
      method: "PATCH",
      path: "/admin/me/preferences",
      body: { theme: "dark" },
      headers: { authorization: `Bearer ${tokens.accessToken}` },
    });
    expect(res.status).toBe(200);
    const me = await adminGet("/admin/auth/me", tokens.accessToken);
    expect(dataOf<{ staff: { theme: string } }>(me.body).staff.theme).toBe(
      "dark",
    );
  });

  it("the demo list names every role once, and the password and code", async () => {
    const demo = demoStaffAccountsSchema.parse(
      dataOf((await adminGet("/demo/admin-accounts")).body),
    );
    expect(demo.accounts).toHaveLength(7);
    expect(new Set(demo.accounts.map((a) => a.role)).size).toBe(7);
  });
});
